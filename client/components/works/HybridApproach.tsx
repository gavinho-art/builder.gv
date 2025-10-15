import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import type { AppData } from "@/lib/data";
import { ArrowRight } from "lucide-react";

const statusTokens: Record<string, { label: string; className: string }> = {
  em_producao: {
    label: "Em produção",
    className: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  },
  planeado: {
    label: "Planeado",
    className: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
  },
  concluido: {
    label: "Concluído",
    className: "bg-primary/10 text-primary",
  },
};

type HybridApproachProps = {
  hybridApproach: AppData["works"]["hybridApproach"];
};

export function HybridApproach({ hybridApproach }: HybridApproachProps) {
  return (
    <section className="space-y-4">
      <header>
        <h2 className="text-lg font-semibold">{hybridApproach.title}</h2>
        <p className="text-sm text-muted-foreground">
          Mantemos os fluxos existentes no Asana enquanto desenvolvemos o módulo
          proprietário de gestão de projetos totalmente integrado.
        </p>
      </header>
      <Card className="p-5">
        <ol className="grid gap-4 md:grid-cols-3">
          {hybridApproach.steps.map((step, index) => {
            const token = statusTokens[step.status] ?? statusTokens.planeado;
            return (
              <li key={step.name} className="flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                    Fase {index + 1}
                  </span>
                  <Badge className={token.className}>{token.label}</Badge>
                </div>
                <h3 className="text-base font-semibold leading-tight">
                  {step.name}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {step.description}
                </p>
                {index < hybridApproach.steps.length - 1 ? (
                  <div className="mt-auto flex items-center gap-1 text-xs text-muted-foreground">
                    Preparar fase seguinte
                    <ArrowRight className="size-3" />
                  </div>
                ) : (
                  <div className="mt-auto text-xs font-medium text-primary">
                    Garante autonomia tecnológica Gavinho
                  </div>
                )}
              </li>
            );
          })}
        </ol>
      </Card>
    </section>
  );
}
