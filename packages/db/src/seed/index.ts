import { prisma } from "../index";
import { starters } from "./data/starters";
import { phrases } from "./data/phrases";
import { clozes } from "./data/clozes";

const log = (message: string) => console.log(`➤ ${message}`);

async function ensureSeedUser() {
  log("Ensuring seed user exists");
  await prisma.user.upsert({
    where: { id: "seed" },
    update: {},
    create: {
      id: "seed",
      email: "seed@yololand.ai",
      name: "Seed User",
      targetLang: "es",
      settings: { formality: "informal", speechEnabled: true, translationHints: true }
    }
  });
}

async function seedStarters() {
  log("Seeding small-talk starters");
  await prisma.starter.deleteMany();
  await prisma.starter.createMany({ data: starters });
}

async function seedPhrases() {
  log("Seeding phrase bank");
  await prisma.vocabItem.deleteMany({ where: { userId: "seed" } });
  await prisma.vocabItem.createMany({
    data: phrases.map((phrase) => ({
      userId: "seed",
      term: phrase.term,
      translation: phrase.translation,
      context: "starter",
      ease: 2.5,
      interval: 1,
      reps: 0,
      dueAt: new Date(),
      lastResult: "unknown"
    })),
    skipDuplicates: true
  });
}

async function seedExercises() {
  log("Seeding cloze templates as exercises");
  await prisma.exercise.deleteMany({ where: { sessionId: "seed" } });
  await prisma.exercise.createMany({
    data: clozes.map((template) => ({
      sessionId: "seed",
      type: "cloze",
      payload: template,
      solution: { missing: template.missing }
    }))
  });
}

async function main() {
  await ensureSeedUser();
  await seedStarters();
  await seedPhrases();
  await seedExercises();
}

main()
  .then(async () => {
    log("Seed complete");
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
