import { Card } from "@/components/ui/card";

type Task = { name: string; start: number; end: number; color?: string };

export default function GanttMini({ tasks }: { tasks: Task[] }) {
  const total = 100;
  return (
    <Card className="p-4">
      <div className="space-y-3">
        {tasks.map((t) => (
          <div key={t.name}>
            <div className="text-xs mb-1 text-muted-foreground">{t.name}</div>
            <div className="h-2 w-full rounded bg-secondary">
              <div
                className="h-2 rounded"
                style={{
                  width: `${((t.end - t.start) / total) * 100}%`,
                  marginLeft: `${(t.start / total) * 100}%`,
                  background: `hsl(var(--brand))`,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
