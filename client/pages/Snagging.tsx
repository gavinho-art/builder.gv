import AppShell from "@/components/layout/AppShell";
import { Card } from "@/components/ui/card";
import { useAppData } from "@/lib/data";

export default function Snagging() {
  const { works } = useAppData();
  const items = works.snagging;
  return (
    <AppShell>
      <h1 className="text-2xl font-semibold tracking-tight mb-2">
        Snagging / Punchlist
      </h1>
      <div className="grid gap-3">
        {items.map((s) => (
          <Card key={s.id} className="p-4 flex items-center gap-3">
            <div className="text-xs font-mono px-2 py-1 rounded bg-secondary">
              {s.id}
            </div>
            <div className="flex-1 text-sm">{s.desc}</div>
            <div
              className={
                "text-xs px-2 py-1 rounded " +
                (s.prioridade === "Alta"
                  ? "bg-destructive text-destructive-foreground"
                  : s.prioridade === "Média"
                    ? "bg-amber-200 text-amber-900"
                    : "bg-secondary")
              }
            >
              {s.prioridade}
            </div>
            <div className="text-xs text-muted-foreground">{s.prazo}</div>
          </Card>
        ))}
      </div>
    </AppShell>
  );
}
