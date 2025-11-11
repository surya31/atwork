import { OPENROUTER_BASE_URL, OPENROUTER_MODEL } from "@yololand/config";

interface SimplifyOptions {
  utterance: string;
  targetLang: string;
  userLang: string;
  mode: "simplify" | "translate" | "explain";
}

export const simplifyOrExplain = async ({ utterance, targetLang, userLang, mode }: SimplifyOptions) => {
  const prompt = mode === "translate"
    ? `Traduce al ${userLang} el siguiente texto manteniendo el tono amable:\n${utterance}`
    : mode === "simplify"
      ? `Reescribe en ${targetLang} con vocabulario A2 y tono amable:\n${utterance}`
      : `Explica en ${userLang} el significado y un ejemplo breve de:\n${utterance}`;

  const response = await fetch(`${OPENROUTER_BASE_URL}/chat/completions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.OPENAI_API_KEY ?? ""}`,
      "HTTP-Referer": "https://yololand.app",
      "X-Title": "YOLOland Coach"
    },
    body: JSON.stringify({
      model: OPENROUTER_MODEL,
      messages: [
        { role: "system", content: "You assist language learners with concise explanations." },
        { role: "user", content: prompt }
      ],
      temperature: 0.5
    })
  });

  if (!response.ok) {
    return "Lo siento, intenta de nuevo.";
  }

  const json = await response.json();
  return json.choices?.[0]?.message?.content ?? "Lo siento, intenta de nuevo.";
};
