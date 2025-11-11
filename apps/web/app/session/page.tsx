import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import { prisma } from "@yololand/db";
import SessionShell from "@/components/session/SessionShell";

export default async function SessionPage() {
  const session = await getServerSession(authOptions);
  if (!session) {
    redirect("/auth/signin");
  }
  let activeSession = await prisma.session.findFirst({
    where: { userId: session.user!.id, endedAt: null },
    orderBy: { startedAt: "desc" },
    include: {
      messages: { orderBy: { createdAt: "asc" } }
    }
  });
  if (!activeSession) {
    activeSession = await prisma.session.create({
      data: {
        userId: session.user!.id,
        language: session.user!.targetLang ?? "es"
      },
      include: {
        messages: true
      }
    });
  }
  return (
    <SessionShell
      sessionId={activeSession.id}
      language={activeSession.language}
      userId={session.user!.id}
      initialMessages={activeSession.messages.map((message) => ({
        id: message.id,
        role: message.role as "user" | "assistant",
        text: message.text,
        sentiment: message.sentiment ?? undefined
      }))}
    />
  );
}
