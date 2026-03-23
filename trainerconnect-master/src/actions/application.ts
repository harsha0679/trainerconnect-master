"use server";

import { db } from "@/db";
import { applications, trainerProfiles, positions, recruiterProfiles } from "@/db/schema";
import { eq, and } from "drizzle-orm";
import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { createThread } from "@/actions/message";
import { createNotification } from "@/actions/notification";
import { applyToPositionSchema } from "@/lib/validations";

export async function applyToPositionAction(prevState: any, formData: FormData) {
  const session = await auth();
  
  if (!session?.user?.id) {
    return { error: "You must be logged in as a Trainer to apply." };
  }

  // 1. Get trainer profile ID
  const tProfile = await db.select().from(trainerProfiles).where(eq(trainerProfiles.userId, session.user.id)).limit(1);
  if (tProfile.length === 0) {
    return { error: "Trainer profile not found. Please complete your profile first." };
  }
  const trainerId = tProfile[0].id;

  // 2. Validate & extract fields
  const parsed = applyToPositionSchema.safeParse({
    positionId: formData.get("positionId")?.toString(),
    dayRate: formData.get("dayRate")?.toString() || "",
    coverNote: formData.get("coverNote")?.toString() || "",
  });
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  const { positionId, dayRate, coverNote: coverNoteRaw } = parsed.data;

  const coverNote = `Proposed Day Rate: ₹${dayRate}\n\n${coverNoteRaw}`;

  try {
    // Check if already applied
    const existing = await db.select({ id: applications.id })
      .from(applications)
      .where(
        and(
          eq(applications.trainerId, trainerId),
          eq(applications.positionId, positionId)
        )
      )
      .limit(1);

    if (existing.length > 0) {
       return { error: "You have already applied to this mandate." };
    }

    // Insert Application
    await db.insert(applications).values({
      positionId,
      trainerId,
      coverNote,
      status: "applied"
    });
  } catch (error: any) {
    console.error("Application failed:", error);
    return { error: "Failed to submit application. Please try again." };
  }

  redirect("/trainer/applications");
}

export async function updateApplicationStatusAction(applicationId: string, status: "shortlisted" | "rejected") {
  const session = await auth();

  if (!session?.user?.id) {
    throw new Error("Unauthorized");
  }

  try {
     const [app] = await db.update(applications)
       .set({ status, updatedAt: new Date() })
       .where(eq(applications.id, applicationId))
       .returning();

     if (app) {
       // Send notification to trainer
       const tProfile = await db.query.trainerProfiles.findFirst({ where: eq(trainerProfiles.id, app.trainerId) });
       const position = await db.query.positions.findFirst({
         where: eq(positions.id, app.positionId),
         with: { recruiter: true }
       });

       if (tProfile && position) {
          const title = status === 'shortlisted' ? `Application Shortlisted!` : `Application Update`;
          const body = status === 'shortlisted' ? `${position.recruiter?.orgName} shortlisted you for ${position.title}.` : `${position.recruiter?.orgName} updated your application status.`;
          
          await createNotification(
             tProfile.userId,
             "status_change",
             title,
             body,
             status === 'shortlisted' ? '/messages' : '/trainer/applications'
          );
       }
     }
  } catch (error: any) {
    console.error("Failed to update application status:", error);
    throw new Error("Database error updating status.");
  }

  if (status === "shortlisted") {
    // Create or get existing thread and navigate
    const threadId = await createThread(applicationId);
    redirect(`/messages/${threadId}`);
  } else {
    redirect("/recruiter/applications");
  }
}
