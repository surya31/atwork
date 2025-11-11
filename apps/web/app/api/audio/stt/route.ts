import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function POST(request: NextRequest) {
  const data = await request.formData();
  const file = data.get("file");
  if (!(file instanceof File)) {
    return NextResponse.json({ error: "Missing audio" }, { status: 400 });
  }
  const transcription = await client.audio.transcriptions.create({
    file,
    model: "whisper-1"
  });
  return NextResponse.json({ text: transcription.text });
}
