import { getServerSession } from "next-auth";
import type { CreateNextContextOptions } from "@trpc/server/adapters/next";
import { authOptions } from "@/lib/auth";
import { prisma } from "@yololand/db";

export const createTRPCContext = async (_opts: CreateNextContextOptions) => {
  const session = await getServerSession(authOptions);
  return {
    session,
    prisma
  };
};

export type Context = Awaited<ReturnType<typeof createTRPCContext>>;
