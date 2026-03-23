import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { db } from "@/db";
import { users } from "@/db/schema";
import { eq } from "drizzle-orm";

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null;
        
        const user = await db.select().from(users).where(eq(users.email, credentials.email as string)).limit(1);
        
        if (!user.length || !user[0].passwordHash) return null;
        
        const passwordsMatch = await bcrypt.compare(credentials.password as string, user[0].passwordHash);
        if (passwordsMatch) return {
          id: user[0].id,
          email: user[0].email,
          name: user[0].name,
          image: user[0].avatarUrl
        } as any;
        
        return null;
      }
    })
  ],
  callbacks: {
    async session({ session, token }) {
      if (token.sub && session.user) {
        session.user.id = token.sub;
        (session.user as any).role = token.role as 'trainer' | 'recruiter' | undefined;
        (session.user as any).status = token.status as 'onboarding' | 'active' | undefined;
      }
      return session;
    },
    async jwt({ token, user, trigger }) {
      // Always refresh role/status from DB on every token refresh
      const userId = user?.id || token.sub;
      if (userId) {
        const dbUser = await db.select().from(users).where(eq(users.id, userId)).limit(1);
        if (dbUser.length > 0) {
          token.role = dbUser[0].role;
          token.status = dbUser[0].status;
        }
      }
      return token;
    },
    async redirect({ url, baseUrl }) {
      // If url is relative, prepend baseUrl
      if (url.startsWith('/')) return `${baseUrl}${url}`;
      // If same origin, allow
      if (url.startsWith(baseUrl)) return url;
      return baseUrl;
    },
    async signIn({ user }) {
      // Allow all sign-ins
      return true;
    }
  },
  session: { strategy: "jwt" },
  pages: {
    signIn: "/login",
  }
});
