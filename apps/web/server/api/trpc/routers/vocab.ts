import { router, protectedProcedure } from "../trpc";
import { z } from "zod";
import { prisma } from "@yololand/db";

export const vocabRouter = router({
  review: router({
    next: protectedProcedure
      .input(z.object({ limit: z.number().min(1).max(20).default(5) }))
      .query(async ({ ctx, input }) => {
        const userId = ctx.session?.user?.id!;
        const items = await prisma.vocabItem.findMany({
          where: {
            userId,
            dueAt: { lte: new Date() }
          },
          orderBy: { dueAt: "asc" },
          take: input.limit
        });
        return { items };
      })
  })
});
