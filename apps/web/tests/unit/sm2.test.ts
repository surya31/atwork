import { sm2, performanceToScore } from "@/lib/srs/sm2";

describe("SM-2 scheduler", () => {
  it("resets reps on failure", () => {
    const item = { ease: 2.5, interval: 10, reps: 3, dueAt: new Date() };
    const result = sm2(item, 2);
    expect(result.reps).toBe(0);
    expect(result.interval).toBe(1);
  });

  it("increases interval on success", () => {
    const item = { ease: 2.5, interval: 10, reps: 3, dueAt: new Date() };
    const result = sm2(item, 5);
    expect(result.interval).toBeGreaterThan(10);
  });

  it("computes performance score", () => {
    expect(performanceToScore(true, false)).toBe(5);
    expect(performanceToScore(true, true)).toBe(4);
    expect(performanceToScore(false, false)).toBe(2);
  });
});
