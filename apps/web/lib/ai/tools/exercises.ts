import { prisma } from "@yololand/db";
import type { ExerciseType } from "@yololand/config";

type MicroExercisePayload = {
  prompt: string;
  options?: string[];
  answer: string;
  type: ExerciseType;
};

interface SessionContext {
  sessionId: string;
  language: string;
  recentErrors: string[];
}

export const proposeMicroExercise = async ({ sessionId, language, recentErrors }: SessionContext): Promise<MicroExercisePayload> => {
  const base = await prisma.exercise.findFirst({
    where: { sessionId: "seed", type: "cloze", payload: { path: ["language"], equals: language } },
    orderBy: { createdAt: "asc" }
  });
  const errorTerm = recentErrors[0];
  if (errorTerm) {
    return {
      prompt: `Completa la frase con la palabra correcta relacionada con "${errorTerm}"`,
      options: undefined,
      answer: errorTerm,
      type: "recall"
    };
  }
  if (base) {
    return {
      prompt: (base.payload as { sentence: string }).sentence.replace("___", "_____"),
      answer: (base.solution as { missing: string }).missing,
      type: "cloze"
    };
  }
  return {
    prompt: "Describe tu día en dos frases usando el pasado.",
    answer: "",
    type: "role"
  };
};

interface GradeResult {
  score: number;
  feedback: string;
  addToReview: boolean;
}

export const gradeExercise = async (exerciseId: string, answer: string): Promise<GradeResult> => {
  const exercise = await prisma.exercise.findUnique({ where: { id: exerciseId } });
  if (!exercise) {
    return { score: 0, feedback: "Ejercicio no encontrado", addToReview: false };
  }
  const solution = exercise.solution as { missing?: string; answer?: string };
  const expected = solution.missing ?? solution.answer ?? "";
  const normalizedUser = answer.trim().toLowerCase();
  const normalizedExpected = expected.trim().toLowerCase();
  const correct = normalizedExpected.length > 0 && normalizedUser.includes(normalizedExpected);
  const score = correct ? 1 : 0;
  await prisma.exercise.update({
    where: { id: exerciseId },
    data: {
      score,
      completedAt: new Date()
    }
  });
  return {
    score,
    feedback: correct ? "¡Bien hecho! Sigue practicando." : `Respuesta esperada: ${expected}`,
    addToReview: !correct
  };
};
