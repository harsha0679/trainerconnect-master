"use server";

import { db } from "@/db";
import { users } from "@/db/schema";
import { eq } from "drizzle-orm";
import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { selectRoleSchema } from "@/lib/validations";

export async function selectRoleAction(role: string) {
  const parsed = selectRoleSchema.safeParse({ role });
  if (!parsed.success) throw new Error(parsed.error.issues[0].message);
  const validRole = parsed.data.role;
  const session = await auth();
  
  if (!session?.user?.id) {
    throw new Error("You must be logged in to select a role.");
  }

  try {
    // Update the user's role in the primary DB record
    await db.update(users)
      .set({ role: validRole })
      .where(eq(users.id, session.user.id));
      
  } catch (error) {
    console.error("Failed to update role:", error);
    throw new Error("Database update failed.");
  }

  // Redirect them to step 1 of their respective flow
  if (validRole === "trainer") {
    redirect("/trainer/onboarding");
  } else {
    redirect("/recruiter/onboarding");
  }
}
