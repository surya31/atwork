import { router } from "../trpc";
import { sessionRouter } from "./session";
import { exercisesRouter } from "./exercises";
import { startersRouter } from "./starters";
import { vocabRouter } from "./vocab";

export const appRouter = router({
  session: sessionRouter,
  exercises: exercisesRouter,
  starters: startersRouter,
  vocab: vocabRouter
});

export type AppRouter = typeof appRouter;
