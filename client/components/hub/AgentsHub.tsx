import { useState } from "react";
import { useAppData } from "@/lib/data";
import { Card } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

export default function AgentsHub() {
  const { agents } = useAppData();
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState<(typeof agents)[number] | null>(null);

  const openAgent = (a: (typeof agents)[number]) => {
    setCurrent(a);
    setOpen(true);
  };

  return (
    <div>
      <h2 className="text-lg font-semibold mb-3">Central de IA (Agentes)</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
        {agents.map((a) => (
          <Card
            key={a.name}
            className="p-4 cursor-pointer hover:shadow-lg transition"
            onClick={() => openAgent(a)}
          >
            <div className="flex items-start justify-between">
              <div>
                <div className="font-medium leading-tight">{a.name}</div>
                <div className="text-sm text-muted-foreground">{a.role}</div>
              </div>
              <div className="text-xs px-2 py-1 rounded bg-secondary">
                {a.status}
              </div>
            </div>
            <div className="mt-2 text-sm">
              Última ação:{" "}
              <span className="text-muted-foreground">{a.last_action}</span>
            </div>
          </Card>
        ))}
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          {current && (
            <>
              <DialogHeader>
                <DialogTitle>{current.name}</DialogTitle>
                <DialogDescription>{current.role}</DialogDescription>
              </DialogHeader>
              <div className="text-sm space-y-2">
                <div>
                  Status:{" "}
                  <span className="px-2 py-0.5 rounded bg-secondary">
                    {current.status}
                  </span>
                </div>
                <div>Última ação: {current.last_action}</div>
                <div className="mt-2">
                  <div className="text-xs text-muted-foreground">
                    Logs recentes
                  </div>
                  <ul className="list-disc pl-5 mt-1 space-y-1">
                    <li>03:15 — Execução concluída</li>
                    <li>02:41 — Tarefa iniciada</li>
                    <li>02:02 — Input validado</li>
                  </ul>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
