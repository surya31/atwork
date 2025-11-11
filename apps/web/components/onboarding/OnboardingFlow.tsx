"use client";

import { useMemo, useState, useTransition } from "react";
import { SupportedLanguages, onboardingMicroCheck, dailyGoals } from "@yololand/config";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { completeOnboarding } from "@/app/(public)/onboarding/actions";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

interface Props {
  user: {
    id: string;
    name?: string | null;
    email?: string | null;
    targetLang?: string;
  };
}

const now = new Date();
const defaultCheckIn = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 20).toISOString();

export default function OnboardingFlow({ user }: Props) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [language, setLanguage] = useState(user.targetLang ?? "es");
  const [goal, setGoal] = useState("10");
  const [checkIn, setCheckIn] = useState(defaultCheckIn);
  const [answers, setAnswers] = useState({ vocab: "0", phrase: "0", short: "" });

  const cefrEstimate = useMemo(() => {
    const correctAnswers = [answers.vocab, answers.phrase].filter((answer) => answer === "0").length;
    return correctAnswers >= 2 ? "B1" : correctAnswers === 1 ? "A2" : "A1";
  }, [answers]);

  const handleSubmit = () => {
    startTransition(async () => {
      const result = await completeOnboarding({
        userId: user.id,
        targetLang: language,
        cefrEstimate,
        dailyCheckinAt: checkIn,
        goals: goal,
        interests: answers.short
      });
      if (result.ok) {
        toast.success("¡Listo! Ajustamos tu plan diario.");
        router.push("/dashboard");
      } else {
        toast.error("No pudimos guardar tus datos");
      }
    });
  };

  const options = onboardingMicroCheck;
  const langOptions = options.vocab.options[language as keyof typeof options.vocab.options];
  const phraseOptions = options.phrase.options[language as keyof typeof options.phrase.options];

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Diseñemos tu práctica ideal</CardTitle>
          <CardDescription>
            Cuéntanos tu idioma objetivo, evalúa tu nivel en 3 minutos y define cuándo quieres tu recordatorio diario.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-6">
          <section className="flex flex-col gap-3">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">Idioma objetivo</h3>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
              {SupportedLanguages.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => setLanguage(lang.code)}
                  className={`card-soft flex items-center justify-center gap-2 rounded-3xl px-4 py-3 text-sm font-medium transition ${
                    language === lang.code ? "ring-2 ring-brand" : "opacity-80"
                  }`}
                >
                  <span>{lang.name}</span>
                </button>
              ))}
            </div>
          </section>

          <section className="flex flex-col gap-3">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">Micro-check de nivel</h3>
            <Tabs defaultValue="vocab" className="w-full">
              <TabsList>
                <TabsTrigger value="vocab">Vocabulario</TabsTrigger>
                <TabsTrigger value="phrase">Frase</TabsTrigger>
                <TabsTrigger value="short">Respuesta corta</TabsTrigger>
              </TabsList>
              <TabsContent value="vocab" className="flex flex-col gap-3">
                <p className="text-sm text-slate-600">{options.vocab.question}</p>
                <div className="grid gap-2">
                  {langOptions.map((option, index) => (
                    <label key={option} className="card-soft flex cursor-pointer items-center justify-between px-4 py-3 text-sm">
                      <span>{option}</span>
                      <input
                        type="radio"
                        name="vocab"
                        value={index.toString()}
                        checked={answers.vocab === index.toString()}
                        onChange={(event) => setAnswers((prev) => ({ ...prev, vocab: event.target.value }))}
                      />
                    </label>
                  ))}
                </div>
              </TabsContent>
              <TabsContent value="phrase" className="flex flex-col gap-3">
                <p className="text-sm text-slate-600">{options.phrase.prompt}</p>
                <div className="grid gap-2">
                  {phraseOptions.map((option, index) => (
                    <label key={option} className="card-soft flex cursor-pointer items-center justify-between px-4 py-3 text-sm">
                      <span>{option}</span>
                      <input
                        type="radio"
                        name="phrase"
                        value={index.toString()}
                        checked={answers.phrase === index.toString()}
                        onChange={(event) => setAnswers((prev) => ({ ...prev, phrase: event.target.value }))}
                      />
                    </label>
                  ))}
                </div>
              </TabsContent>
              <TabsContent value="short" className="flex flex-col gap-3">
                <p className="text-sm text-slate-600">{options.shortReplyPrompt[language as keyof typeof options.shortReplyPrompt]}</p>
                <Input
                  placeholder="Escribe una frase"
                  value={answers.short}
                  onChange={(event) => setAnswers((prev) => ({ ...prev, short: event.target.value }))}
                />
              </TabsContent>
            </Tabs>
          </section>

          <section className="grid gap-4 md:grid-cols-2">
            <div className="flex flex-col gap-3">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">Check-in diario</h3>
              <Input type="datetime-local" value={checkIn.slice(0, 16)} onChange={(event) => setCheckIn(event.target.value)} />
            </div>
            <div className="flex flex-col gap-3">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">Objetivo diario</h3>
              <div className="flex gap-2">
                {dailyGoals.map((option) => (
                  <button
                    key={option.key}
                    onClick={() => setGoal(option.key)}
                    className={`card-soft flex-1 rounded-3xl px-4 py-3 text-sm font-medium transition ${
                      goal === option.key ? "ring-2 ring-brand" : "opacity-80"
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>
          </section>

          <div className="flex flex-col gap-2 rounded-3xl bg-brand-soft/80 p-6 text-sm text-slate-600">
            <span className="font-semibold text-brand">Tu nivel estimado: {cefrEstimate}</span>
            <span>
              Ajustaremos el tono y las correcciones a tu nivel. Puedes volver a esta pantalla en cualquier momento desde ajustes.
            </span>
          </div>

          <Button className="self-end" size="lg" onClick={handleSubmit} disabled={isPending}>
            {isPending ? "Guardando..." : "Guardar y entrar en la app"}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
