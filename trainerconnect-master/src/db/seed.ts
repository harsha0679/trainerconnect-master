import "dotenv/config";
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "./schema";
import bcryptjs from "bcryptjs";

const sql = neon(process.env.DATABASE_URL!);
const db = drizzle(sql, { schema });

async function seed() {
  console.log("Seeding Database...");

  try {
    console.log("Cleaning up existing data...");
    await db.delete(schema.users);
    
    const passwordHash = await bcryptjs.hash("password123", 10);

    // 1. Create Recruiter
    console.log("Creating Recruiter...");
    const [recruiter] = await db.insert(schema.users).values({
      name: "Acme Corp Recruiter",
      email: "recruiter@acmecorp.xyz",
      passwordHash,
      role: "recruiter"
    }).returning();

    const [recruiterProfile] = await db.insert(schema.recruiterProfiles).values({
      userId: recruiter.id,
      orgName: "Acme Corp",
      orgType: "corporate",
      bio: "Leading technology provider with a strong focus on internal scaling and capability development.",
      website: "https://acmecorp.xyz",
      verified: true
    }).returning();

    // 2. Create Trainers
    console.log("Creating Trainers...");
    const [trainer1] = await db.insert(schema.users).values({
      name: "Sarah Johnson",
      email: "sarah@expert-training.xyz",
      passwordHash,
      role: "trainer"
    }).returning();

    const [trainer1Profile] = await db.insert(schema.trainerProfiles).values({
      userId: trainer1.id,
      summary: "Former AWS engineer with 8 years of experience delivering highly-rated corporate bootcamps across APAC.",
      languages: JSON.stringify(["English", "Hindi", "Kannada"]),
      experienceYears: 8,
      dayRateMin: 20000,
      dayRateMax: 30000,
      availability: "available",
      profileStatus: "live",
      slug: "sarah-johnson-aws-devops"
    }).returning();

    await db.insert(schema.trainerSkills).values([
      { trainerId: trainer1Profile.id, skill: "AWS" },
      { trainerId: trainer1Profile.id, skill: "Kubernetes" },
      { trainerId: trainer1Profile.id, skill: "DevOps" }
    ]);

    const [trainer2] = await db.insert(schema.users).values({
      name: "Raj Patel",
      email: "raj.patel@ai-mentors.in",
      passwordHash,
      role: "trainer"
    }).returning();

    const [trainer2Profile] = await db.insert(schema.trainerProfiles).values({
      userId: trainer2.id,
      summary: "Helping Fortune 500 teams integrate production-ready RAG architectures and fine-tune open-source models.",
      languages: JSON.stringify(["English", "Hindi", "Gujarati"]),
      experienceYears: 12,
      dayRateMin: 30000,
      dayRateMax: 40000,
      availability: "available",
      profileStatus: "live",
      slug: "raj-patel-genai"
    }).returning();

    await db.insert(schema.trainerSkills).values([
      { trainerId: trainer2Profile.id, skill: "Python" },
      { trainerId: trainer2Profile.id, skill: "LangChain" },
      { trainerId: trainer2Profile.id, skill: "LLMs" }
    ]);

    // 3. Create Positions (Mandates)
    console.log("Creating Positions...");
    const [pos1] = await db.insert(schema.positions).values({
      recruiterId: recruiterProfile.id,
      title: "Generative AI for Enterprise Architects",
      slug: "generative-ai-for-enterprise-architects-mumbai-1029",
      recruiterNote: "Looking for an expert to train our internal enterprise architecture team on Generative AI architectures, RAG implementation, and LLM evaluation over a rigorous 5-day bootcamp. The audience consists of senior technical leaders.",
      budgetMin: 35000,
      budgetMax: 50000,
      duration: "5 Days",
      startDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(),
      mode: "offline",
      city: "Mumbai",
      targetAudience: "Architects",
      status: "open"
    }).returning();

    const [pos2] = await db.insert(schema.positions).values({
      recruiterId: recruiterProfile.id,
      title: "React & Next.js Bootcamp",
      slug: "react-nextjs-bootcamp-online-8347",
      recruiterNote: "We are migrating our legacy dashboard to Next.js App Router and need a hands-on trainer to upskill our frontend team. Must have strong knowledge of React Server Components and Server Actions.",
      budgetMin: 15000,
      budgetMax: 20000,
      duration: "3 Weeks (Weekends)",
      startDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
      mode: "online",
      targetAudience: "Intermediate Developers",
      status: "open"
    }).returning();

    // 4. Create an Application
    console.log("Creating Dummy Applications...");
    const [application] = await db.insert(schema.applications).values({
      positionId: pos1.id,
      trainerId: trainer2Profile.id, // Raj Patel applies for GenAI
      status: "shortlisted",
      coverNote: "I've deployed multiple RAG pipelines in production and can definitely upskill your architects."
    }).returning();

    // 5. Create a Thread Message between recruiter and trainer2
    console.log("Creating Messages Thread...");
    // Use application ID as a deterministic thread ID to mirror action logic
    await db.insert(schema.messages).values({
      threadId: application.id, 
      senderId: recruiter.id,
      receiverId: trainer2.id,
      linkedPositionId: pos1.id,
      content: "Hi Raj, your profile looks great. Can we schedule a quick sync to discuss the curriculum?",
    });

    console.log("Seeding Complete!");
  } catch (error) {
    console.error("Seeding Failed:", error);
  }
}

seed();
