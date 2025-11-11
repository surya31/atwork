import { router, protectedProcedure } from "../trpc";
import { z } from "zod";
import { generateSmallTalkStarter } from "@/lib/ai/tools/smallTalk";

export const startersRouter = router({
  daily: protectedProcedure
    .input(z.object({ userId: z.string().optional(), language: z.string() }))
    .query(async ({ ctx, input }) => {
      const userId = input.userId ?? ctx.session?.user?.id!;
      const starter = await generateSmallTalkStarter({
        userId,
        language: input.language,
        dayOfWeek: new Date().getDay()
      });
      return { starter };
    })
});
