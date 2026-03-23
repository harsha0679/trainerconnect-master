"use server";

import { db } from "@/db";
import { trainerProfiles, users } from "@/db/schema";
import { eq } from "drizzle-orm";
import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { trainerProfileSchema } from "@/lib/validations";

export async function createTrainerProfileAction(prevState: any, formData: FormData) {
  const session = await auth();
  
  if (!session?.user?.id) {
    return { error: "Unauthorized" };
  }

  const parsed = trainerProfileSchema.safeParse({
    city: formData.get("city")?.toString() || null,
    phone: formData.get("phone")?.toString() || null,
    headline: formData.get("headline")?.toString() || "",
    summary: formData.get("summary")?.toString() || "",
  });
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  const { city, phone, headline, summary: summaryRaw } = parsed.data;
  const combinedSummary = `${headline}\n\n${summaryRaw}`.trim();

  try {
    // 1. Update User basic info
    await db.update(users)
      .set({ city, phone, status: "active" })
      .where(eq(users.id, session.user.id));

    // 2. Setup Trainer Profile
    const existing = await db.select().from(trainerProfiles).where(eq(trainerProfiles.userId, session.user.id)).limit(1);
    
    if (existing.length > 0) {
       await db.update(trainerProfiles)
         .set({ summary: combinedSummary, profileStatus: "in_progress", updatedAt: new Date() })
         .where(eq(trainerProfiles.userId, session.user.id));
    } else {
       await db.insert(trainerProfiles).values({
         userId: session.user.id,
         summary: combinedSummary,
         profileStatus: "in_progress",
       });
    }
  } catch (error: any) {
    console.error("Trainer profile creation failed:", error);
    return { error: "Failed to save profile details. Please try again." };
  }

  // Redirect to dashboard
  redirect("/trainer/dashboard");
}
