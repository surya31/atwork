"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

interface Props {
  summary: {
    words: string[];
    messages: number;
    exercisesCompleted: number;
    funScore: number;
    returnIntent: boolean;
  };
}

export default function SessionSummary({ summary }: Props) {
  const router = useRouter();
  return (
    <Card className="lg:col-span-2">
      <CardHeader>
        <CardTitle>Resumen de la sesión</CardTitle>
        <CardDescription>Celebramos tus avances.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <div className="rounded-3xl bg-white/70 p-4 text-sm text-slate-600">
          <p>Mensajes intercambiados: {summary.messages}</p>
          <p>Ejercicios completados: {summary.exercisesCompleted}</p>
          <p>¿Volverías mañana?: {summary.returnIntent ? "Sí" : "Quizá"}</p>
        </div>
        <div className="rounded-3xl bg-brand-soft/70 p-4 text-sm text-slate-700">
          <span className="font-semibold">Palabras para repasar:</span>
          <div className="mt-2 flex flex-wrap gap-2">
            {summary.words.map((word) => (
              <span key={word} className="badge-emoji">
                ✨ {word}
              </span>
            ))}
            {summary.words.length === 0 && <span>No hubo palabras difíciles hoy.</span>}
          </div>
        </div>
        <Button onClick={() => router.push("/dashboard")}>Volver al dashboard</Button>
      </CardContent>
    </Card>
  );
}
