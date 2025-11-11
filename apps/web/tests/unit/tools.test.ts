import { proposeMicroExercise, gradeExercise } from "@/lib/ai/tools/exercises";

const mockExercise = {
  id: "seed-exercise",
  type: "cloze",
  payload: { sentence: "Tengo ___ libros", language: "es" },
  solution: { missing: "tres" }
};

jest.mock("@yololand/db", () => ({
  prisma: {
    exercise: {
      findFirst: jest.fn().mockResolvedValue(mockExercise),
      findUnique: jest.fn().mockResolvedValue(mockExercise),
      update: jest.fn().mockResolvedValue({})
    }
  }
}));

describe("exercise tools", () => {
  it("prefers recall exercise when recent error exists", async () => {
    const result = await proposeMicroExercise({ sessionId: "1", language: "es", recentErrors: ["cafetería"] });
    expect(result.type).toBe("recall");
    expect(result.answer).toBe("cafetería");
  });

  it("falls back to seed cloze when no errors", async () => {
    const result = await proposeMicroExercise({ sessionId: "1", language: "es", recentErrors: [] });
    expect(result.type).toBe("cloze");
    expect(result.answer).toBe("tres");
  });

  it("grades exercise and returns feedback", async () => {
    const result = await gradeExercise("seed-exercise", "tres libros");
    expect(result.score).toBe(1);
    expect(result.feedback).toContain("Bien");
  });
});
