import { prisma } from "@yololand/db";
import { performanceToScore, sm2 } from "@/lib/srs/sm2";

interface SchedulerInput {
  userId: string;
  term: string;
  translation: string;
  context?: string;
  correct: boolean;
  hesitation: boolean;
}

export const srsScheduler = async ({ userId, term, translation, context, correct, hesitation }: SchedulerInput) => {
  const existing = await prisma.vocabItem.findFirst({ where: { userId, term } });
  if (!existing) {
    const next = sm2({ ease: 2.5, interval: 1, reps: 0, dueAt: new Date() }, performanceToScore(correct, hesitation));
    await prisma.vocabItem.create({
      data: {
        userId,
        term,
        translation,
        context: context ?? "session",
        ease: next.ease,
        interval: next.interval,
        reps: next.reps,
        dueAt: next.dueAt,
        lastResult: correct ? "pass" : "fail"
      }
    });
    return;
  }
  const next = sm2(
    { ease: existing.ease, interval: existing.interval, reps: existing.reps, dueAt: existing.dueAt },
    performanceToScore(correct, hesitation)
  );
  await prisma.vocabItem.update({
    where: { id: existing.id },
    data: {
      ease: next.ease,
      interval: next.interval,
      reps: next.reps,
      dueAt: next.dueAt,
      lastResult: correct ? "pass" : "fail"
    }
  });
};
