import AppShell from "@/components/layout/AppShell";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useAppData } from "@/lib/data";
import { useState } from "react";

export default function Concierge() {
  const { concierge } = useAppData();
  const [messages, setMessages] = useState(concierge.messages);
  const [text, setText] = useState("");
  const send = () => {
    if (!text.trim()) return;
    const next = [...messages, { role: "user", text }];
    // resposta mock
    next.push({
      role: "assistant",
      text: "Recebido! Vou verificar e retorno com o status.",
    });
    setMessages(next);
    setText("");
  };
  return (
    <AppShell>
      <h1 className="text-2xl font-semibold tracking-tight mb-2">
        Concierge Digital
      </h1>
      <Card className="p-4 max-w-2xl">
        <div className="space-y-2 min-h-64">
          {messages.map((m, i) => (
            <div
              key={i}
              className={
                m.role === "assistant" ? "text-sm" : "text-sm text-right"
              }
            >
              <span
                className={
                  m.role === "assistant"
                    ? "inline-block px-3 py-1 rounded bg-secondary"
                    : "inline-block px-3 py-1 rounded bg-brand text-black"
                }
              >
                {m.text}
              </span>
            </div>
          ))}
        </div>
        <div className="mt-3 flex gap-2">
          <input
            className="flex-1 rounded border px-2 py-1 text-sm"
            placeholder="Escreva sua mensagem"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <Button onClick={send}>Enviar</Button>
        </div>
      </Card>
    </AppShell>
  );
}
