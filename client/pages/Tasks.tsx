import AppShell from "@/components/layout/AppShell";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useAppData } from "@/lib/data";
import { useEffect, useMemo, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog";

const defaultColumns = ["Backlog", "Em Progresso", "Concluído"] as const;

type Status = (typeof defaultColumns)[number];

type Task = {
  title: string;
  assignee: string;
  due: string;
  priority: string;
  status: Status;
  time_spent?: string;
};

type Board = Record<Status, Task[]>;

export default function Tasks() {
  const { tasks } = useAppData();
  const [columns, setColumns] = useState<Status[]>([...defaultColumns]);
  const [board, setBoard] = useState<Board>({
    Backlog: [],
    "Em Progresso": [],
    Concluído: [],
  });
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const next: Board = { Backlog: [], "Em Progresso": [], Concluído: [] };
    tasks.forEach((t) =>
      next[(t.status as Status) ?? "Backlog"].push({
        ...t,
        time_spent: "—",
      } as Task),
    );
    setBoard(next);
  }, [tasks]);

  const addColumn = () => {
    const name = prompt("Nome da coluna");
    if (!name) return;
    setColumns((c) => [...c, name as Status]);
    setBoard((b) => ({ ...b, [name as Status]: [] }));
  };

  const startDrag = (task: Task) => (e: React.DragEvent) => {
    e.dataTransfer.setData("text/plain", JSON.stringify(task));
  };
  const handleDrop = (status: Status) => (e: React.DragEvent) => {
    e.preventDefault();
    const data = e.dataTransfer.getData("text/plain");
    try {
      const task = JSON.parse(data) as Task;
      setBoard((prev) => {
        const clean: Board = Object.fromEntries(
          columns.map((c) => [
            c,
            prev[c as Status]?.filter((t) => t !== task) ?? [],
          ]),
        ) as Board;
        clean[status] = [...(clean[status] ?? []), { ...task, status }];
        return clean;
      });
    } catch {}
  };

  const prevent = (e: React.DragEvent) => e.preventDefault();

  const NewTask = () => {
    const [title, setTitle] = useState("");
    const [assignee, setAssignee] = useState("");
    const [due, setDue] = useState("");
    const [priority, setPriority] = useState("média");
    const suggestions = useMemo(
      () =>
        title
          ? [
              `Definir requisitos para: ${title}`,
              `Executar ${title}`,
              `Validar ${title} com equipa`,
            ]
          : [],
      [title],
    );

    return (
      <div className="grid gap-2 text-sm">
        <input
          className="rounded border px-2 py-1"
          placeholder="Título"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          className="rounded border px-2 py-1"
          placeholder="Responsável"
          value={assignee}
          onChange={(e) => setAssignee(e.target.value)}
        />
        <input
          className="rounded border px-2 py-1"
          placeholder="Prazo"
          value={due}
          onChange={(e) => setDue(e.target.value)}
        />
        <select
          className="rounded border px-2 py-1"
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          <option value="alta">Alta</option>
          <option value="média">Média</option>
          <option value="baixa">Baixa</option>
        </select>
        {suggestions.length > 0 && (
          <div className="mt-2">
            <div className="text-xs text-muted-foreground mb-1">
              Subtarefas sugeridas (IA)
            </div>
            <ul className="list-disc pl-5 space-y-1">
              {suggestions.map((s, i) => (
                <li key={i}>{s}</li>
              ))}
            </ul>
          </div>
        )}
        <div className="flex justify-end gap-2 mt-2">
          <Button variant="secondary" onClick={() => setOpen(false)}>
            Cancelar
          </Button>
          <Button
            onClick={() => {
              const task: Task = {
                title,
                assignee,
                due,
                priority,
                status: "Backlog",
                time_spent: "0h",
              };
              setBoard((prev) => ({
                ...prev,
                Backlog: [task, ...prev.Backlog],
              }));
              setOpen(false);
            }}
          >
            Criar
          </Button>
        </div>
      </div>
    );
  };

  return (
    <AppShell>
      <div className="mb-3 flex items-center justify-between">
        <h1 className="text-2xl font-semibold tracking-tight">Tarefas</h1>
        <div className="flex gap-2">
          <Button variant="secondary" onClick={addColumn}>
            Adicionar coluna
          </Button>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button>Nova tarefa</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Nova tarefa</DialogTitle>
                <DialogDescription>
                  Crie uma tarefa; a IA sugere subtarefas automaticamente.
                </DialogDescription>
              </DialogHeader>
              <NewTask />
            </DialogContent>
          </Dialog>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {columns.map((col) => (
          <Card
            key={col as string}
            className="p-3 min-h-64"
            onDragOver={prevent}
            onDrop={handleDrop(col)}
          >
            <div className="text-sm font-medium mb-2">{col as string}</div>
            <div className="space-y-2">
              {(board[col] ?? []).map((t, i) => (
                <div
                  key={i}
                  className="rounded border p-2 bg-card cursor-grab"
                  draggable
                  onDragStart={startDrag(t)}
                >
                  <div className="text-sm font-medium">{t.title}</div>
                  <div className="text-xs text-muted-foreground flex flex-wrap items-center gap-2">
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
                    <span>•</span>
                    <span>{t.time_spent ?? "—"}</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </AppShell>
  );
}
