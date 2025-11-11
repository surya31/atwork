"use server";

import { prisma } from "@yololand/db";

interface OnboardingPayload {
  userId: string;
  targetLang: string;
  cefrEstimate: string;
  dailyCheckinAt: string;
  goals: string;
  interests?: string;
}

export async function completeOnboarding(payload: OnboardingPayload) {
  await prisma.user.update({
    where: { id: payload.userId },
    data: {
      targetLang: payload.targetLang,
      cefrEstimate: payload.cefrEstimate,
      dailyCheckinAt: new Date(payload.dailyCheckinAt),
      settings: {
        formality: payload.targetLang === "es" ? "informal" : "formal",
        speechEnabled: true,
        translationHints: true,
        goals: payload.goals,
        interests: payload.interests
      }
    }
  });
  return { ok: true };
}
