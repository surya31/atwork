import edgeTTS from "edge-tts";
import { SupportedLanguages } from "@yololand/config";

export const synthesizeSpeech = async (text: string, language: string) => {
  const voice = SupportedLanguages.find((lang) => lang.code === language)?.defaultVoice ?? "es-ES-ElviraNeural";
  const result = await edgeTTS.synthesize({ text, voice });
  const chunks: Buffer[] = [];
  for await (const chunk of result) {
    if (chunk.type === "audio") {
      chunks.push(Buffer.from(chunk.data));
    }
  }
  return Buffer.concat(chunks);
};
