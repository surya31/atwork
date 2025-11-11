import { z } from "zod";

export const SupportedLanguages = [
  { code: "es", name: "Spanish", locale: "es-ES", defaultVoice: "es-ES-ElviraNeural" },
  { code: "fr", name: "French", locale: "fr-FR", defaultVoice: "fr-FR-DeniseNeural" },
  { code: "de", name: "German", locale: "de-DE", defaultVoice: "de-DE-KatjaNeural" },
  { code: "ja", name: "Japanese", locale: "ja-JP", defaultVoice: "ja-JP-NanamiNeural" }
] as const;

export type SupportedLanguageCode = (typeof SupportedLanguages)[number]["code"];

export const defaultLanguage: SupportedLanguageCode = "es";

export const onboardingMicroCheck = {
  vocab: {
    question: "Choose the correct translation for 'train station'",
    options: {
      es: ["la estación", "el avión", "la bicicleta"],
      fr: ["la gare", "l'aéroport", "la voiture"],
      de: ["der Bahnhof", "der Flughafen", "der Strand"],
      ja: ["えき", "くうこう", "じてんしゃ"]
    },
    answerIndex: {
      es: 0,
      fr: 0,
      de: 0,
      ja: 0
    }
  },
  phrase: {
    prompt: "Select the best response to someone asking about your weekend",
    options: {
      es: ["Fue tranquilo, leí un libro.", "Tengo tres hermanos.", "Son las dos."],
      fr: ["C'était calme, j'ai lu un livre.", "J'ai trois soeurs.", "Il est deux heures."],
      de: ["Es war ruhig, ich habe ein Buch gelesen.", "Ich habe drei Brüder.", "Es ist zwei Uhr."],
      ja: ["のんびりでした。本を読みました。", "兄が三人います。", "二時です。"]
    },
    answerIndex: {
      es: 0,
      fr: 0,
      de: 0,
      ja: 0
    }
  },
  shortReplyPrompt: {
    es: "Cuenta en una frase qué te gustaría practicar esta semana.",
    fr: "En une phrase, dis ce que tu veux pratiquer cette semaine.",
    de: "Sag in einem Satz, was du diese Woche üben möchtest.",
    ja: "今週練習したいことを一文で教えてください。"
  }
};

export const dailyGoals = [
  { key: "10", label: "10 min" },
  { key: "15", label: "15 min" },
  { key: "20", label: "20 min" }
] as const;

export const settingsSchema = z.object({
  formality: z.enum(["informal", "formal"]).default("informal"),
  speechEnabled: z.boolean().default(true),
  translationHints: z.boolean().default(true)
});

export type UserSettings = z.infer<typeof settingsSchema>;

export const defaultSettings: UserSettings = {
  formality: "informal",
  speechEnabled: true,
  translationHints: true
};

export const XP_THRESHOLDS = [0, 150, 400, 800, 1500, 2500];

export const sentimentScale = ["positive", "neutral", "frustrated", "confused"] as const;
export type Sentiment = (typeof sentimentScale)[number];

export const exerciseTypes = ["cloze", "recall", "listen", "role"] as const;
export type ExerciseType = (typeof exerciseTypes)[number];

export interface StarterSeed {
  language: SupportedLanguageCode;
  text: string;
  tags: string[];
}

export interface PhraseSeed {
  language: SupportedLanguageCode;
  term: string;
  translation: string;
}

export interface ClozeTemplate {
  language: SupportedLanguageCode;
  sentence: string;
  missing: string;
}

export const keyboardShortcuts = {
  toggleMic: "M",
  hint: "H",
  translate: "T"
};

export const analyticsEvents = {
  onboardingCompleted: "onboarding_completed",
  sessionStarted: "session_started",
  sessionEnded: "session_ended",
  exerciseCompleted: "exercise_completed",
  feedbackSubmitted: "feedback_submitted"
} as const;

export type AnalyticsEventKey = keyof typeof analyticsEvents;

export const OPENROUTER_MODEL = "google/gemma-2-9b-it";

export const OPENROUTER_BASE_URL = "https://openrouter.ai/api/v1";

