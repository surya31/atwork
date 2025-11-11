import type { Sentiment } from "@yololand/config";

const sentimentKeywords: Record<Sentiment, string[]> = {
  positive: ["gracias", "feliz", "bien", "content"],
  neutral: ["ok", "vale", "bien"],
  frustrated: ["difícil", "frustr", "no puedo", "molest"],
  confused: ["no entiendo", "qué significa", "perdido", "confus"]
};

export const detectSentiment = (utterance: string): Sentiment => {
  const normalized = utterance.toLowerCase();
  if (sentimentKeywords.frustrated.some((token) => normalized.includes(token))) {
    return "frustrated";
  }
  if (sentimentKeywords.confused.some((token) => normalized.includes(token))) {
    return "confused";
  }
  if (sentimentKeywords.positive.some((token) => normalized.includes(token))) {
    return "positive";
  }
  return "neutral";
};
