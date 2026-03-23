"use server";

import { db } from "@/db";
import { recruiterProfiles, users } from "@/db/schema";
import { eq } from "drizzle-orm";
import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { recruiterProfileSchema } from "@/lib/validations";

export async function createRecruiterProfileAction(prevState: any, formData: FormData) {
  const session = await auth();
  
  if (!session?.user?.id) {
    return { error: "Unauthorized" };
  }

  const parsed = recruiterProfileSchema.safeParse({
    orgName: formData.get("orgName")?.toString(),
    website: formData.get("website")?.toString() || "",
    orgType: formData.get("orgType")?.toString() || "other",
  });
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  const { orgName, website, orgType } = parsed.data;

  try {
    // Check if profile already exists
    const existing = await db.select().from(recruiterProfiles).where(eq(recruiterProfiles.userId, session.user.id)).limit(1);
    
    if (existing.length > 0) {
       // Update
       await db.update(recruiterProfiles)
         .set({ orgName, website, orgType: orgType as any, updatedAt: new Date() })
         .where(eq(recruiterProfiles.userId, session.user.id));
    } else {
       // Insert
       await db.insert(recruiterProfiles).values({
         userId: session.user.id,
         orgName,
         website,
         orgType: orgType as any,
         verified: false,
       });
    }

    // Mark user status as active
    await db.update(users)
      .set({ status: "active" })
      .where(eq(users.id, session.user.id));

  } catch (error: any) {
    console.error("Recruiter profile creation failed:", error);
    return { error: "Failed to save profile. Please try again." };
  }

  // Redirect to dashboard after successful profile creation
  redirect("/recruiter/dashboard");
}
