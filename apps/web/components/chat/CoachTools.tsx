"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { trpc } from "@/lib/trpc/client";
import { Separator } from "@/components/ui/separator";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Mic, Sparkles, Lightbulb, Turtle, Volume2, EyeOff } from "lucide-react";
import { toast } from "sonner";
import { useSettingsStore } from "@/lib/store/useSettingsStore";

interface Props {
  language: string;
  userId: string;
  onHint: () => Promise<void>;
  onTranslate: () => Promise<void>;
  onSlowDown: () => Promise<void>;
}

export default function CoachTools({ language, userId, onHint, onTranslate, onSlowDown }: Props) {
  const { data, refetch } = trpc.starters.daily.useQuery({ userId, language });
  const speechEnabled = useSettingsStore((state) => state.speechEnabled);
  const translationHints = useSettingsStore((state) => state.translationHints);
  const toggleSpeech = useSettingsStore((state) => state.toggleSpeech);
  const toggleHints = useSettingsStore((state) => state.toggleHints);

  useEffect(() => {
    const interval = setInterval(() => refetch(), 1000 * 60 * 60);
    return () => clearInterval(interval);
  }, [refetch]);

  return (
    <div className="flex flex-col gap-4">
      <Card>
        <CardHeader>
          <CardTitle>Coach Tools</CardTitle>
          <CardDescription>Activa ayudas tácticas en tiempo real.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4 text-sm text-slate-600">
          <div className="rounded-3xl bg-white/80 p-4">
            <span className="font-semibold text-brand">Starter del día</span>
            <p className="mt-2 text-slate-700">{data?.starter ?? "Cargando inspiración..."}</p>
          </div>
          <Separator />
          <TooltipProvider>
            <div className="flex flex-wrap gap-3">
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="secondary" onClick={onHint} className="gap-2">
                    <Lightbulb size={18} /> Hint
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Recibe una pista contextual o ejemplo corto.</TooltipContent>
              </Tooltip>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="secondary" onClick={onTranslate} className="gap-2">
                    <Sparkles size={18} /> Traducir
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Traduce el último mensaje a tu idioma base.</TooltipContent>
              </Tooltip>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="secondary" onClick={onSlowDown} className="gap-2">
                    <Turtle size={18} /> Más lento
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Solicita una respuesta simplificada.</TooltipContent>
              </Tooltip>
            </div>
          </TooltipProvider>
          <Separator />
          <div className="flex flex-col gap-2">
            <Button variant="secondary" className="gap-2" onClick={toggleSpeech}>
              <Volume2 size={18} /> Voz coach {speechEnabled ? "activada" : "silenciada"}
            </Button>
            <Button variant="secondary" className="gap-2" onClick={toggleHints}>
              <EyeOff size={18} /> Hints {translationHints ? "visibles" : "ocultos"}
            </Button>
            <Button
              variant="secondary"
              className="gap-2"
              onClick={() => toast("Grabadora lista. Usa la tecla M para alternar.")}
            >
              <Mic size={18} /> Micro
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
