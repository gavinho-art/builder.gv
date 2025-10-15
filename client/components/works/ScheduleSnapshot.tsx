import { Card } from "@/components/ui/card";
import type { AppData } from "@/lib/data";
import { useMemo } from "react";

function getTotalDuration(gantt: AppData["works"]["gantt"]) {
  return gantt.reduce((acc, task) => Math.max(acc, task.end), 0);
}

type ScheduleSnapshotProps = {
  gantt: AppData["works"]["gantt"];
};

export function ScheduleSnapshot({ gantt }: ScheduleSnapshotProps) {
  const total = useMemo(() => getTotalDuration(gantt), [gantt]);

  return (
    <Card className="p-6">
      <header className="mb-4">
        <h3 className="text-base font-semibold leading-tight">
          Cronograma dinâmico
        </h3>
        <p className="text-sm text-muted-foreground">
          Simulações “what-if” e reprogramações rápidas quando procurement ou
          fornecedores sofrem alterações.
        </p>
      </header>
      <div className="space-y-4">
        {gantt.map((task) => {
          const width = ((task.end - task.start) / total) * 100;
          const offset = (task.start / total) * 100;
          return (
            <div key={task.name}>
              <div className="flex items-center justify-between text-xs uppercase tracking-wide text-muted-foreground">
                <span>{task.name}</span>
                <span>
                  D{task.start} → D{task.end}
                </span>
              </div>
              <div className="relative mt-2 h-2 rounded-full bg-muted">
                <div
                  className="absolute inset-y-0 rounded-full bg-primary"
                  style={{
                    width: `${width}%`,
                    left: `${offset}%`,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
