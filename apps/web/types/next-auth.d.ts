import NextAuth, { type DefaultSession } from "next-auth";

declare module "next-auth" {
  interface Session {
    user?: {
      id: string;
      email?: string | null;
      name?: string | null;
      targetLang?: string;
      settings?: Record<string, unknown>;
    } & DefaultSession["user"]; 
  }
}
