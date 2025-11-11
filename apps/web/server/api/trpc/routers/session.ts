import { z } from "zod";
import { router, protectedProcedure } from "../trpc";
import { runCoachTurn } from "@/lib/ai/coach";
import { prisma } from "@yololand/db";
import { initServerAnalytics, captureServerEvent } from "@yololand/analytics";
import { analyticsEvents } from "@yololand/config";

if (process.env.POSTHOG_API_KEY) {
  initServerAnalytics(process.env.POSTHOG_API_KEY, process.env.POSTHOG_HOST);
}

const startInput = z.object({
  language: z.string().optional()
});

export const sessionRouter = router({
  start: protectedProcedure.input(startInput).mutation(async ({ ctx, input }) => {
    const userId = ctx.session?.user?.id!;
    const session = await prisma.session.create({
      data: {
        userId,
        language: input.language ?? ctx.session?.user?.targetLang ?? "es"
      }
    });
    captureServerEvent(userId, analyticsEvents.sessionStarted, { sessionId: session.id });
    return session;
  }),
  send: protectedProcedure
    .input(
      z.object({
        sessionId: z.string(),
        text: z.string(),
        audio: z.string().optional()
      })
    )
    .mutation(async ({ ctx, input }) => {
      const userId = ctx.session?.user?.id!;
      const user = await prisma.user.findUnique({ where: { id: userId } });
      if (!user) throw new Error("User not found");

      const historyRecords = await prisma.message.findMany({
        where: { sessionId: input.sessionId },
        orderBy: { createdAt: "asc" }
      });

      const message = await prisma.message.create({
        data: {
          sessionId: input.sessionId,
          role: "user",
          text: input.text,
          sentiment: "neutral"
        }
      });

      const history = historyRecords.map((entry) => ({ role: entry.role as "user" | "assistant", content: entry.text }));
      const coachResponse = await runCoachTurn({
        userId,
        sessionId: input.sessionId,
        language: user.targetLang,
        history,
        latestUserMessage: input.text,
        userLocale: user.locale ?? "en-US"
      });

      const assistantMessage = await prisma.message.create({
        data: {
          sessionId: input.sessionId,
          role: "assistant",
          text: coachResponse.text,
          sentiment: coachResponse.sentiment
        }
      });

      let exerciseRecord: { id: string; prompt: string; type: string } | undefined;
      if (coachResponse.injectedExercise) {
        const created = await prisma.exercise.create({
          data: {
            sessionId: input.sessionId,
            type: coachResponse.injectedExercise.type,
            payload: {
              prompt: coachResponse.injectedExercise.prompt,
              answer: coachResponse.injectedExercise.answer
            },
            solution: {
              answer: coachResponse.injectedExercise.answer
            }
          }
        });
        await prisma.message.update({ where: { id: assistantMessage.id }, data: { exerciseId: created.id } });
        exerciseRecord = { id: created.id, prompt: coachResponse.injectedExercise.prompt, type: coachResponse.injectedExercise.type };
      }

      return {
        message,
        assistant: assistantMessage,
        exercise: exerciseRecord
      };
    }),
  end: protectedProcedure
    .input(
      z.object({
        sessionId: z.string(),
        funScore: z.number().min(1).max(5),
        difficulty: z.enum(["easy", "just-right", "hard"]),
        returnIntent: z.boolean()
      })
    )
    .mutation(async ({ ctx, input }) => {
      const userId = ctx.session?.user?.id!;
      const session = await prisma.session.update({
        where: { id: input.sessionId },
        data: {
          endedAt: new Date(),
          funScore: input.funScore,
          difficultySelfReport: input.difficulty,
          returnIntent: input.returnIntent
        },
        include: {
          messages: true,
          exercises: true
        }
      });

      captureServerEvent(userId, analyticsEvents.sessionEnded, {
        sessionId: session.id,
        funScore: input.funScore,
        difficulty: input.difficulty,
        returnIntent: input.returnIntent
      });

      const newWords = session.exercises
        .filter((exercise) => exercise.type === "cloze")
        .map((exercise) => (exercise.solution as { missing?: string }).missing)
        .filter(Boolean);

      return {
        summary: {
          words: newWords,
          messages: session.messages.length,
          exercisesCompleted: session.exercises.filter((exercise) => exercise.completedAt).length,
          funScore: input.funScore,
          returnIntent: input.returnIntent
        }
      };
    })
});
