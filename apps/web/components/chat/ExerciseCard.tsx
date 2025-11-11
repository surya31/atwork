"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

interface Props {
  exercise: {
    id: string;
    prompt: string;
    type: string;
  };
  onSubmit: (answer: string) => void;
  onSkip: () => void;
}

export default function ExerciseCard({ exercise, onSubmit, onSkip }: Props) {
  const [answer, setAnswer] = useState("");

  return (
    <Card className="mx-4 mb-4 border border-brand/20 bg-white/90">
      <CardHeader>
        <CardTitle>Mini reto ({exercise.type})</CardTitle>
        <CardDescription>Completa en menos de un minuto.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <p className="text-sm text-slate-700">{exercise.prompt}</p>
        <Textarea value={answer} onChange={(event) => setAnswer(event.target.value)} placeholder="Tu respuesta" />
        <div className="flex gap-2">
          <Button onClick={() => onSubmit(answer)} disabled={!answer.trim()}>
            Enviar
          </Button>
          <Button variant="ghost" onClick={onSkip}>
            Saltar
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
