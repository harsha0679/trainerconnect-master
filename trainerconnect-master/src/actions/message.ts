"use server";

import { db } from "@/db";
import { messages, applications } from "@/db/schema";
import { eq } from "drizzle-orm";
import { auth } from "@/lib/auth";
import { revalidatePath } from "next/cache";
import { sendMessageSchema } from "@/lib/validations";

/**
 * Creates or retrieves a message thread ID between a recruiter and trainer for a specific application.
 */
export async function createThread(applicationId: string) {
  const session = await auth();
  if (!session?.user?.id) throw new Error("Unauthorized");
  
  // Get Application Details
  const app = await db.query.applications.findFirst({
    where: eq(applications.id, applicationId),
    with: {
      position: true,
      trainer: true,
    }
  });

  if (!app) throw new Error("Application not found");

  const positionId = app.positionId;
  const trainerUserId = app.trainer.userId;
  const recruiterUserId = session.user.id; // The person creating the thread is the recruiter

  // Since we don't have a messageThreads table, we group by a generated or assumed string
  // For MVP, threadId will be: "req-[positionId]-trainer-[trainerUserId]"
  const threadId = `req-${positionId}-trainer-${trainerUserId}`;

  // Optionally send an automated text if no messages exist yet
  const existingMessages = await db.query.messages.findMany({
    where: eq(messages.threadId, threadId),
    limit: 1,
  });

  if (existingMessages.length === 0) {
     await db.insert(messages).values({
        threadId,
        senderId: recruiterUserId,
        receiverId: trainerUserId,
        content: `Your profile has been shortlisted for the mandate: ${app.position?.title}. Let's chat!`,
        linkedPositionId: positionId,
     });
  }

  return threadId;
}

export async function sendMessageAction(formData: FormData) {
  const session = await auth();
  if (!session?.user?.id) return { error: "Unauthorized" };

  const parsed = sendMessageSchema.safeParse({
    threadId: formData.get("threadId")?.toString(),
    receiverId: formData.get("receiverId")?.toString(),
    content: formData.get("content")?.toString(),
    linkedPositionId: formData.get("linkedPositionId")?.toString() || null,
  });
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  const { threadId, receiverId, content, linkedPositionId } = parsed.data;

  try {
     await db.insert(messages).values({
        threadId,
        senderId: session.user.id,
        receiverId,
        content,
        linkedPositionId: linkedPositionId || null
     });
       
     revalidatePath(`/messages/${threadId}`);
     return { success: true };
  } catch (error) {
     console.error("Failed to send message:", error);
     return { error: "Failed to send message" };
  }
}
