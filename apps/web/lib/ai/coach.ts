import { coachSystemPrompt } from "./prompts/coach";
import { OPENROUTER_BASE_URL, OPENROUTER_MODEL } from "@yololand/config";
import { detectSentiment } from "./tools/sentiment";
import { generateSmallTalkStarter } from "./tools/smallTalk";
import { proposeMicroExercise, gradeExercise } from "./tools/exercises";
import { simplifyOrExplain } from "./tools/explain";
import { srsScheduler } from "./tools/srs";

export interface ChatMessage {
  role: "user" | "assistant" | "system";
  content: string;
}

export interface CoachTurnInput {
  userId: string;
  sessionId: string;
  language: string;
  history: ChatMessage[];
  latestUserMessage: string;
  userLocale: string;
  toolsEnabled?: {
    microExercises: boolean;
    sentiment: boolean;
  };
}

export interface CoachTurnResult {
  text: string;
  sentiment: string;
  injectedExercise?: {
    type: string;
    prompt: string;
    answer?: string;
  };
}

const toOpenRouterMessages = (history: ChatMessage[]) => history.map((msg) => ({ role: msg.role, content: msg.content }));

export const runCoachTurn = async ({
  userId,
  sessionId,
  language,
  history,
  latestUserMessage,
  userLocale,
  toolsEnabled = { microExercises: true, sentiment: true }
}: CoachTurnInput): Promise<CoachTurnResult> => {
  const sentiment = toolsEnabled.sentiment ? detectSentiment(latestUserMessage) : "neutral";

  const dayOfWeek = new Date().getDay();
  const starter = await generateSmallTalkStarter({ userId, language, dayOfWeek });

  const messages = [
    { role: "system", content: coachSystemPrompt },
    ...toOpenRouterMessages(history),
    {
      role: "user",
      content: `${latestUserMessage}\n\nContexto adicional:\n- Idioma objetivo: ${language}\n- Sentimiento detectado: ${sentiment}\n- Saludo sugerido: ${starter}`
    }
  ];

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
      messages,
      temperature: sentiment === "frustrated" || sentiment === "confused" ? 0.5 : 0.8,
      max_tokens: 480
    })
  });

  if (!response.ok) {
    return { text: "Lo siento, la red está lenta. Intentemos de nuevo.", sentiment };
  }

  const data = await response.json();
  const text = data.choices?.[0]?.message?.content ?? "Listo para continuar";

  let injectedExercise: CoachTurnResult["injectedExercise"] | undefined;
  if (toolsEnabled.microExercises && history.filter((msg) => msg.role === "assistant").length % 6 === 5) {
    const exercise = await proposeMicroExercise({ sessionId, language, recentErrors: history.slice(-5).map((msg) => msg.content) });
    injectedExercise = exercise;
  }

  return { text, sentiment, injectedExercise };
};

export { gradeExercise, simplifyOrExplain, srsScheduler };
