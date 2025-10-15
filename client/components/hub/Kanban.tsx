import { useEffect, useMemo, useState } from "react";
import { useAppData } from "@/lib/data";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const columns = ["Backlog", "Em Progresso", "Concluído"] as const;

type Task = {
  title: string;
  assignee: string;
  due: string;
  priority: string;
  status: (typeof columns)[number];
};

type Board = Record<(typeof columns)[number], Task[]>;

export default function Kanban() {
  const { tasks } = useAppData();
  const [board, setBoard] = useState<Board>(() => ({
    Backlog: [],
    "Em Progresso": [],
    Concluído: [],
  }));

  useEffect(() => {
    const next: Board = { Backlog: [], "Em Progresso": [], Concluído: [] };
    tasks.forEach((t) => next[t.status].push(t as Task));
    setBoard(next);
  }, [tasks]);

  const onDrop = (status: (typeof columns)[number], task: Task) => {
    setBoard((prev) => {
      const removed: Board = { Backlog: [], "Em Progresso": [], Concluído: [] };
      (Object.keys(prev) as (keyof Board)[]).forEach((k) => {
        removed[k] = prev[k].filter((t) => t !== task);
      });
      removed[status] = [...removed[status], { ...task, status }];
      return removed;
    });
  };

  const startDrag = (task: Task) => (e: React.DragEvent) => {
    e.dataTransfer.setData("text/plain", JSON.stringify(task));
  };

  const handleDrop =
    (status: (typeof columns)[number]) => (e: React.DragEvent) => {
      e.preventDefault();
      const data = e.dataTransfer.getData("text/plain");
      try {
        const task = JSON.parse(data) as Task;
        onDrop(status, task);
      } catch {}
    };

  const prevent = (e: React.DragEvent) => e.preventDefault();

  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-lg font-semibold">Tarefas e Cronogramas</h2>
        <Button variant="secondary">Sincronizar com Asana</Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {columns.map((col) => (
          <Card
            key={col}
            className="p-3 min-h-64"
            onDragOver={prevent}
            onDrop={handleDrop(col)}
          >
            <div className="text-sm font-medium mb-2">{col}</div>
            <div className="space-y-2">
              {board[col].map((t, i) => (
                <div
                  key={i}
                  className="rounded border p-2 bg-card cursor-grab"
                  draggable
                  onDragStart={startDrag(t)}
                >
                  <div className="text-sm font-medium">{t.title}</div>
                  <div className="text-xs text-muted-foreground flex items-center gap-2">
                    <span>{t.assignee}</span>
                    <span>•</span>
                    <span>{t.due}</span>
                    <span>•</span>
                    <span
                      className={
                        t.priority === "alta"
                          ? "text-red-600"
                          : t.priority === "média"
                            ? "text-amber-600"
                            : "text-emerald-600"
                      }
                    >
                      {t.priority}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
