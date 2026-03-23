"use server";

import { db } from "@/db";
import { positions, recruiterProfiles } from "@/db/schema";
import { eq } from "drizzle-orm";
import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { createPositionSchema } from "@/lib/validations";

export async function createPositionAction(prevState: any, formData: FormData) {
  const session = await auth();
  
  if (!session?.user?.id) {
    return { error: "Unauthorized" };
  }

  // 1. Get the recruiter's profile ID
  const rProfile = await db.select().from(recruiterProfiles).where(eq(recruiterProfiles.userId, session.user.id)).limit(1);
  if (rProfile.length === 0) {
    return { error: "Recruiter profile not found. Please complete onboarding." };
  }

  const recruiterId = rProfile[0].id;

  // 2. Validate & extract fields
  const parsed = createPositionSchema.safeParse({
    title: formData.get("title")?.toString(),
    mode: formData.get("mode")?.toString() || "both",
    city: formData.get("city")?.toString() || "",
    description: formData.get("description")?.toString() || "",
    targetAudience: formData.get("targetAudience")?.toString() || "",
    duration: formData.get("duration")?.toString() || "",
    budgetMax: formData.get("budgetMax")?.toString() || null,
    startDate: formData.get("startDate")?.toString() || null,
  });
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  const { title, mode, city, description, targetAudience, duration, budgetMax, startDate } = parsed.data;

  // Generate slug
  const titleSlug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
  const slug = `${titleSlug}-${Date.now().toString().slice(-6)}`;

  try {
    await db.insert(positions).values({
      recruiterId,
      title,
      mode,
      city,
      recruiterNote: description,
      targetAudience,
      duration,
      budgetMax,
      startDate,
      slug,
      status: "open"
    });
  } catch (error: any) {
    console.error("Position creation failed:", error);
    return { error: "Failed to create mandate. Please check your inputs." };
  }

  redirect("/recruiter/positions");
}
