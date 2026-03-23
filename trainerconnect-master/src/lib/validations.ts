import { z } from "zod";

// ─── Auth ─────────────────────────────────────────────────────
export const signupSchema = z.object({
  email: z.string().email("Invalid email address").max(255),
  password: z.string().min(6, "Password must be at least 6 characters").max(128),
  name: z.string().min(1, "Name is required").max(100).optional(),
});

export const loginSchema = z.object({
  email: z.string().email("Invalid email address").max(255),
  password: z.string().min(1, "Password is required").max(128),
});

// ─── Role ─────────────────────────────────────────────────────
export const selectRoleSchema = z.object({
  role: z.enum(["trainer", "recruiter"], { message: "Role must be trainer or recruiter" }),
});

// ─── Trainer ──────────────────────────────────────────────────
export const trainerProfileSchema = z.object({
  city: z.string().max(100).optional().nullable(),
  phone: z.string().max(20).optional().nullable(),
  headline: z.string().max(200).optional().default(""),
  summary: z.string().max(2000).optional().default(""),
});

// ─── Recruiter ────────────────────────────────────────────────
export const recruiterProfileSchema = z.object({
  orgName: z.string().min(1, "Organization name is required").max(200),
  website: z.string().url("Invalid URL").max(500).optional().nullable().or(z.literal("")),
  orgType: z.enum(["corporate", "institute", "agency", "startup", "other"]).optional().default("other"),
});

// ─── Position ─────────────────────────────────────────────────
export const createPositionSchema = z.object({
  title: z.string().min(1, "Title is required").max(255),
  mode: z.enum(["online", "offline", "both"]).optional().default("both"),
  city: z.string().max(100).optional().default(""),
  description: z.string().max(5000).optional().default(""),
  targetAudience: z.string().max(255).optional().default(""),
  duration: z.string().max(100).optional().default(""),
  budgetMax: z.coerce.number().int().positive().optional().nullable(),
  startDate: z.string().optional().nullable(),
});

// ─── Application ──────────────────────────────────────────────
export const applyToPositionSchema = z.object({
  positionId: z.string().uuid("Invalid position ID"),
  dayRate: z.string().max(20).optional().default(""),
  coverNote: z.string().max(5000).optional().default(""),
});

// ─── Message ──────────────────────────────────────────────────
export const sendMessageSchema = z.object({
  threadId: z.string().min(1, "Thread ID is required"),
  receiverId: z.string().uuid("Invalid receiver ID"),
  content: z.string().min(1, "Message cannot be empty").max(10000),
  linkedPositionId: z.string().uuid().optional().nullable().or(z.literal("")),
});
