import { NextRequest, NextResponse } from "next/server";
import { synthesizeSpeech } from "@/lib/ai/tts";

export async function POST(request: NextRequest) {
  const { text, language } = await request.json();
  if (!text) {
    return NextResponse.json({ error: "Missing text" }, { status: 400 });
  }
  const audio = await synthesizeSpeech(text, language ?? "es");
  return new NextResponse(audio, {
    headers: {
      "Content-Type": "audio/mpeg"
    }
  });
}
