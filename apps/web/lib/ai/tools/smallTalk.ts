import { prisma } from "@yololand/db";
import { SupportedLanguages } from "@yololand/config";

interface GenerateSmallTalkInput {
  userId: string;
  language: string;
  dayOfWeek: number;
}

export const generateSmallTalkStarter = async ({ userId, language, dayOfWeek }: GenerateSmallTalkInput) => {
  const fallbackLanguage = SupportedLanguages.find((lang) => lang.code === language) ? language : "es";
  const starters = await prisma.starter.findMany({
    where: { language: fallbackLanguage },
    take: 60
  });
  if (starters.length === 0) {
    return "¿Qué te gustaría practicar hoy?";
  }
  const index = dayOfWeek % starters.length;
  return starters[index]?.text ?? starters[0].text;
};
