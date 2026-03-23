"use server";

import { db } from "@/db";
import { users } from "@/db/schema";
import { eq } from "drizzle-orm";
import bcrypt from "bcryptjs";
import { signIn } from "@/lib/auth";
import { signupSchema, loginSchema } from "@/lib/validations";

export async function signupAction(prevState: any, formData: FormData) {
  const parsed = signupSchema.safeParse({
    email: formData.get("email")?.toString(),
    password: formData.get("password")?.toString(),
    name: formData.get("name")?.toString(),
  });
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  const { email, password, name } = parsed.data;

  try {
    const existing = await db.select().from(users).where(eq(users.email, email)).limit(1);
    
    if (existing.length > 0) {
      return { error: "A user already exists with this email address." };
    }

    const passwordHash = await bcrypt.hash(password, 10);
    
    await db.insert(users).values({
      email,
      name,
      passwordHash,
      role: null as any, 
      status: "onboarding",
    });

  } catch (error: any) {
    console.error("Registration error:", error);
    return { error: "Database error during registration. Please try again." };
  }
  
  try {
    await signIn("credentials", { email, password, redirectTo: "/select-role" });
  } catch(error: any) {
    if (error?.message === "NEXT_REDIRECT") throw error; 
    return { error: "Registration succeeded but auto-login failed. Please sign in manually." };
  }
}

export async function loginAction(prevState: any, formData: FormData) {
  const parsed = loginSchema.safeParse({
    email: formData.get("email")?.toString(),
    password: formData.get("password")?.toString(),
  });
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  const { email, password } = parsed.data;

  // Look up user role for redirect
  const dbUser = await db.select().from(users).where(eq(users.email, email)).limit(1);
  let redirectTo = "/select-role";
  if (dbUser.length > 0 && dbUser[0].role) {
    redirectTo = dbUser[0].role === "recruiter" ? "/recruiter/dashboard" : "/trainer/dashboard";
  }

  try {
    await signIn("credentials", { email, password, redirectTo });
  } catch(error: any) {
     if (error?.message === "NEXT_REDIRECT") throw error;
     console.error("Login attempt failed:", error);
     return { error: "Invalid email address or password combination." };
  }
}

export async function googleLoginAction() {
   await signIn("google", { redirectTo: "/select-role" });
}
