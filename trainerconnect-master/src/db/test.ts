import "dotenv/config";
import { db } from "./index";
import { users } from "./schema";

async function testConnection() {
  try {
    console.log("DATABASE_URL is:", process.env.DATABASE_URL?.substring(0, 15) + "...");
    console.log("Ping: Connecting to Neon database...");
    const allUsers = await db.select().from(users);
    console.log("Pong: Database connection successful! ✅");
    console.log(`Current number of users in the system: ${allUsers.length}`);
    process.exit(0);
  } catch (err) {
    console.error("❌ Database connection failed:", err);
    process.exit(1);
  }
}

testConnection();
