import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@yololand/db";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { generateSmallTalkStarter } from "@/lib/ai/tools/smallTalk";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { SupportedLanguages } from "@yololand/config";
import { format } from "date-fns";
import { es } from "date-fns/locale";

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);
  if (!session) {
    redirect("/auth/signin");
  }
  const user = await prisma.user.findUnique({
    where: { id: session.user!.id },
    include: {
      sessions: { orderBy: { startedAt: "desc" }, take: 5 },
      vocabItems: { orderBy: { updatedAt: "desc" }, take: 6 }
    }
  });
  if (!user) {
    redirect("/onboarding");
  }
  const streak = user.sessions.filter((s) => s.startedAt > new Date(Date.now() - 1000 * 60 * 60 * 24 * 3)).length;
  const xp = user.sessions.length * 120 + user.vocabItems.length * 10;
  const level = Math.floor(Math.log2(xp / 150 + 1)) + 1;
  const coins = xp / 5;
  const language = SupportedLanguages.find((lang) => lang.code === user.targetLang)?.name ?? "Español";
  const starter = await generateSmallTalkStarter({ userId: user.id, language: user.targetLang, dayOfWeek: new Date().getDay() });

  return (
    <div className="flex flex-col gap-8">
      <section className="flex flex-col gap-4 rounded-[36px] bg-white/90 p-8 shadow-card md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col gap-3">
          <span className="badge-emoji w-fit">🔥 Racha {streak} días</span>
          <h2 className="text-3xl font-semibold">Hola {user.name ?? "explorer"}, list@ para otra charla en {language}?</h2>
          <p className="text-slate-600">Tu coach tiene un starter listo: “{starter}”. Vamos a mantener el impulso.</p>
          <div className="flex items-center gap-6 text-sm text-slate-500">
            <span>XP {xp}</span>
            <span>Level {level}</span>
            <span>Coins {Math.round(coins)}</span>
          </div>
        </div>
        <Button asChild size="lg">
          <Link href="/session">Iniciar sesión de hoy</Link>
        </Button>
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Check-in diario</CardTitle>
            <CardDescription>Programado para {user.dailyCheckinAt ? format(user.dailyCheckinAt, "HH:mm", { locale: es }) : "20:00"}</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <div className="rounded-3xl bg-brand-soft/70 p-4 text-sm text-slate-600">{starter}</div>
            <Button asChild variant="secondary">
              <Link href="/session">Repasar starter</Link>
            </Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Palabras que vuelven hoy</CardTitle>
            <CardDescription>Refuerza tu memoria con un repaso rápido.</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm text-slate-600">
              {user.vocabItems.slice(0, 5).map((item) => (
                <li key={item.id} className="flex items-center justify-between rounded-2xl bg-white/80 px-4 py-2">
                  <span>{item.term}</span>
                  <span className="text-slate-400">{item.translation}</span>
                </li>
              ))}
              {user.vocabItems.length === 0 && <li>No tienes palabras pendientes. ¡Genial!</li>}
            </ul>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Objetivo diario</CardTitle>
            <CardDescription>{(user.settings as any)?.goals ?? "10 min"} de práctica intencional</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <Progress value={(user.sessions.length % 10) * 10} />
            <span className="text-sm text-slate-500">Completa 10 sesiones para subir al siguiente nivel.</span>
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Últimas sesiones</CardTitle>
            <CardDescription>Observa tu consistencia.</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3 text-sm text-slate-600">
              {user.sessions.map((sessionItem) => (
                <li key={sessionItem.id} className="flex items-center justify-between rounded-2xl bg-white/80 px-4 py-3">
                  <span>{format(sessionItem.startedAt, "dd MMM", { locale: es })}</span>
                  <span>{sessionItem.funScore ? `Diversión ${sessionItem.funScore}/5` : "En progreso"}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Ajustes rápidos</CardTitle>
            <CardDescription>Personaliza tu tono y ayudas visuales.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-3 text-sm text-slate-600">
            <div className="flex items-center justify-between rounded-2xl bg-white/80 px-4 py-3">
              <span>Idioma objetivo</span>
              <span className="font-semibold text-brand">{language}</span>
            </div>
            <div className="flex items-center justify-between rounded-2xl bg-white/80 px-4 py-3">
              <span>Formalidad</span>
              <span className="font-semibold text-brand">{(user.settings as any)?.formality ?? "informal"}</span>
            </div>
            <div className="flex items-center justify-between rounded-2xl bg-white/80 px-4 py-3">
              <span>Audio coach</span>
              <span className="font-semibold text-brand">{(user.settings as any)?.speechEnabled ? "On" : "Off"}</span>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
