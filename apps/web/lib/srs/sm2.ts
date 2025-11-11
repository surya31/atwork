export interface SM2Item {
  ease: number;
  interval: number;
  reps: number;
  dueAt: Date;
}

export type Performance = 0 | 1 | 2 | 3 | 4 | 5;

const MIN_EASE = 1.3;

export const sm2 = (item: SM2Item, performance: Performance): SM2Item => {
  const next = { ...item };
  if (performance < 3) {
    next.reps = 0;
    next.interval = 1;
  } else {
    next.reps += 1;
    switch (next.reps) {
      case 1:
        next.interval = 1;
        break;
      case 2:
        next.interval = 6;
        break;
      default:
        next.interval = Math.round(next.interval * next.ease);
    }
  }

  next.ease = Math.max(
    MIN_EASE,
    next.ease + (0.1 - (5 - performance) * (0.08 + (5 - performance) * 0.02))
  );
  const due = new Date();
  due.setDate(due.getDate() + next.interval);
  next.dueAt = due;
  return next;
};

export const performanceToScore = (correct: boolean, hesitation: boolean): Performance => {
  if (!correct) return 2;
  if (hesitation) return 4;
  return 5;
};
