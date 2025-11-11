"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { trpc } from "@/lib/trpc/client";
import ChatPane from "@/components/chat/ChatPane";
import CoachTools from "@/components/chat/CoachTools";
import ExerciseCard from "@/components/chat/ExerciseCard";
import SessionSummary from "@/components/chat/SessionSummary";
import { toast } from "sonner";

interface Message {
  id: string;
  role: "user" | "assistant";
  text: string;
  sentiment?: string;
  exerciseId?: string;
}

interface Props {
  sessionId: string;
  language: string;
  userId: string;
  initialMessages: Message[];
}

export default function SessionShell({ sessionId, language, userId, initialMessages }: Props) {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState("");
  const [activeExercise, setActiveExercise] = useState<{ id: string; prompt: string; type: string } | null>(null);
  const [showSummary, setShowSummary] = useState(false);
  const [summary, setSummary] = useState<any>(null);
  const [pendingMessageId, setPendingMessageId] = useState<string | null>(null);

  const sendMutation = trpc.session.send.useMutation({
    onSuccess: (data) => {
      setMessages((prev) => {
        const updated = [...prev];
        if (pendingMessageId) {
          const index = updated.findIndex((msg) => msg.id === pendingMessageId);
          if (index >= 0) {
            updated[index] = {
              id: data.message.id,
              role: "user",
              text: data.message.text,
              sentiment: data.message.sentiment ?? undefined
            };
          }
        }
        updated.push({
          id: data.assistant.id,
          role: "assistant",
          text: data.assistant.text,
          sentiment: data.assistant.sentiment ?? undefined,
          exerciseId: data.assistant.exerciseId ?? undefined
        });
        return updated;
      });
      setPendingMessageId(null);
      if (data.exercise) {
        setActiveExercise(data.exercise);
      } else {
        setActiveExercise(null);
      }
    },
    onError: () => {
      if (pendingMessageId) {
        setMessages((prev) => prev.filter((msg) => msg.id !== pendingMessageId));
      }
      toast.error("No pudimos enviar tu mensaje. Intenta de nuevo.");
    },
    onSettled: () => setInput("")
  });

  const endMutation = trpc.session.end.useMutation({
    onSuccess: (data) => {
      setSummary(data.summary);
      setShowSummary(true);
    },
    onError: () => toast.error("No pudimos cerrar la sesión")
  });

  const exerciseMutation = trpc.exercises.submit.useMutation();

  const handleSend = () => {
    if (!input.trim()) return;
    const tempId = `temp-${crypto.randomUUID()}`;
    const userMessage: Message = { id: tempId, role: "user", text: input };
    setMessages((prev) => [...prev, userMessage]);
    setPendingMessageId(tempId);
    sendMutation.mutate({ sessionId, text: input });
  };

  const handleSubmitExercise = async (answer: string) => {
    if (!activeExercise) return;
    toast.promise(
      exerciseMutation.mutateAsync({ exerciseId: activeExercise.id, answer }),
      {
        loading: "Calificando...",
        success: (result) => {
          setActiveExercise(null);
          return result.feedback;
        },
        error: "No pudimos calificar"
      }
    );
  };

  const handleEndSession = () => {
    endMutation.mutate({ sessionId, funScore: 5, difficulty: "just-right", returnIntent: true });
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
      <Card className="flex h-[70vh] flex-col overflow-hidden p-0">
        <ChatPane messages={messages} />
        {activeExercise && (
          <ExerciseCard exercise={activeExercise} onSubmit={handleSubmitExercise} onSkip={() => setActiveExercise(null)} />
        )}
        <div className="mt-auto flex items-center gap-3 border-t border-white/60 bg-white/70 p-4">
          <Input
            placeholder="Escribe en el idioma objetivo..."
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                event.preventDefault();
                handleSend();
              }
            }}
          />
          <Button onClick={handleSend} disabled={sendMutation.isLoading}>
            {sendMutation.isLoading ? "Enviando..." : "Enviar"}
          </Button>
          <Button variant="secondary" onClick={handleEndSession} disabled={endMutation.isLoading}>
            Terminar
          </Button>
        </div>
      </Card>
      <CoachTools
        language={language}
        userId={userId}
        onHint={async () => toast("Pista: usa el pretérito para responder.")}
        onTranslate={async () => toast("Traducción activada temporalmente")}
        onSlowDown={async () => toast("Mensaje repetido lentamente")}
      />
      {showSummary && summary && <SessionSummary summary={summary} />}
    </div>
  );
}
