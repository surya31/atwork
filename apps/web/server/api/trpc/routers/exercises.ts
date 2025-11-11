import { z } from "zod";
import { router, protectedProcedure } from "../trpc";
import { gradeExercise, srsScheduler } from "@/lib/ai/coach";
import { prisma } from "@yololand/db";

export const exercisesRouter = router({
  submit: protectedProcedure
    .input(
      z.object({
        exerciseId: z.string(),
        answer: z.string()
      })
    )
    .mutation(async ({ ctx, input }) => {
      const userId = ctx.session?.user?.id!;
      const result = await gradeExercise(input.exerciseId, input.answer);
      const exercise = await prisma.exercise.findUnique({ where: { id: input.exerciseId } });
      if (exercise?.payload && typeof exercise.payload === "object") {
        const payload = exercise.payload as { answer?: string; translation?: string };
        await srsScheduler({
          userId,
          term: payload.answer ?? input.answer,
          translation: payload.translation ?? input.answer,
          correct: result.score >= 0.8,
          hesitation: false
        });
      }
      return result;
    })
});
