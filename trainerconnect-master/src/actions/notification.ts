"use server";

import { db } from "@/db";
import { notifications } from "@/db/schema";
import { eq } from "drizzle-orm";
import { auth } from "@/lib/auth";
import { revalidatePath } from "next/cache";

export async function createNotification(
  userId: string,
  type: 'new_application' | 'status_change' | 'message' | 'position_match' | 'recruiter_update',
  title: string,
  body?: string,
  actionUrl?: string
) {
  try {
     await db.insert(notifications).values({
        userId,
        type,
        title,
        body,
        actionUrl
     });
  } catch (err) {
     console.error("Failed to create notification", err);
  }
}

export async function markAllNotificationsReadAction() {
  const session = await auth();
  if (!session?.user?.id) throw new Error("Unauthorized");

  try {
     await db.update(notifications)
       .set({ isRead: true })
       .where(eq(notifications.userId, session.user.id));
     revalidatePath("/notifications");
  } catch (err) {
     console.error("Failed to mark notifications read", err);
  }
}
