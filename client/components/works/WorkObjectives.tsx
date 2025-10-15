import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import type { AppData } from "@/lib/data";

const palette = [
  "bg-brand/10 text-brand-foreground",
  "bg-primary/10 text-primary",
  "bg-secondary/20 text-secondary-foreground",
  "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
];

type WorkObjectivesProps = {
  vision: AppData["works"]["vision"];
  objectives: AppData["works"]["objectives"];
};

export function WorkObjectives({ vision, objectives }: WorkObjectivesProps) {
  return (
    <section className="grid gap-4 lg:grid-cols-[1.6fr_2.4fr]">
      <Card className="p-6 flex flex-col gap-3">
        <span className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
          Visão estratégica
        </span>
        <h2 className="text-xl font-semibold leading-tight">
          {vision.headline}
        </h2>
        <p className="text-sm text-muted-foreground">{vision.statement}</p>
      </Card>
      <div className="grid gap-3 sm:grid-cols-2">
        {objectives.map((objective, index) => (
          <Card key={objective.title} className="p-5">
            <Badge
              className={`mb-3 text-xs font-medium ${palette[index % palette.length]}`}
            >
              Objetivo {index + 1}
            </Badge>
            <h3 className="text-base font-semibold">{objective.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              {objective.description}
            </p>
          </Card>
        ))}
      </div>
    </section>
  );
}
