"use client";

import { useEffect, useRef } from "react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

interface Message {
  id: string;
  role: "user" | "assistant";
  text: string;
  sentiment?: string;
}

interface Props {
  messages: Message[];
}

export default function ChatPane({ messages }: Props) {
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="flex-1 space-y-3 overflow-y-auto bg-white/60 p-6">
      {messages.map((message) => (
        <div
          key={message.id}
          className={cn("flex items-start gap-3", message.role === "user" ? "justify-end" : "justify-start")}
        >
          {message.role === "assistant" && (
            <Avatar>
              <AvatarFallback>AI</AvatarFallback>
            </Avatar>
          )}
          <div
            className={cn(
              "max-w-[70%] rounded-3xl px-5 py-3 text-sm leading-relaxed shadow-sm",
              message.role === "assistant"
                ? "bg-brand-soft/60 text-slate-700"
                : "bg-brand text-white"
            )}
          >
            {message.text}
            {message.sentiment && message.role === "assistant" && (
              <div className="mt-2 text-xs uppercase text-slate-400">Mood: {message.sentiment}</div>
            )}
          </div>
        </div>
      ))}
      <div ref={endRef} />
    </div>
  );
}
