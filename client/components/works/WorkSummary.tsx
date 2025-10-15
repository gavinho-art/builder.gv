import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import type { AppData } from "@/lib/data";
import { ArrowUpRight, Calendar, MapPin } from "lucide-react";

const euroFormatter = new Intl.NumberFormat("pt-PT", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 0,
});

const riskVariant: Record<string, { label: string; className: string }> = {
  Controlado: {
    label: "Controlado",
    className: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  },
  "Sob vigilância": {
    label: "Sob vigilância",
    className: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
  },
  Crítico: {
    label: "Crítico",
    className: "bg-rose-500/10 text-rose-600 dark:text-rose-400",
  },
};

function formatVariance(value: number) {
  const formatted = euroFormatter.format(Math.abs(value));
  if (value === 0)
    return { formatted: formatted, tone: "text-muted-foreground", prefix: "±" };
  return {
    formatted,
    tone:
      value > 0
        ? "text-emerald-600 dark:text-emerald-400"
        : "text-rose-600 dark:text-rose-400",
    prefix: value > 0 ? "+" : "-",
  };
}

type WorkSummaryProps = {
  summary: AppData["works"]["summary"];
};

export function WorkSummary({ summary }: WorkSummaryProps) {
  const variance = formatVariance(summary.budget.variance);
  const risk = riskVariant[summary.riskLevel] ?? riskVariant.Controlado;

  return (
    <Card className="p-6">
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
              Projeto
            </p>
            <h2 className="text-2xl font-semibold leading-tight">
              {summary.project}
            </h2>
            <div className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="size-4" />
              <span>{summary.location}</span>
            </div>
          </div>
          <div className="flex flex-col items-start gap-2 md:items-end">
            <Badge className="bg-primary/10 text-primary">
              {summary.stage}
            </Badge>
            <Badge className={risk.className}>{risk.label}</Badge>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-xs uppercase tracking-wide text-muted-foreground">
              Avanço global
            </p>
            <div className="mt-2 space-y-2">
              <div className="text-2xl font-semibold">
                {summary.completion}%
              </div>
              <Progress value={summary.completion} />
              <p className="text-xs text-muted-foreground">
                Sincronizado com cronograma, procurement e reporting.
              </p>
            </div>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wide text-muted-foreground">
              Próximo marco
            </p>
            <div className="mt-2 flex items-start gap-2 text-sm">
              <Calendar className="mt-0.5 size-4 text-muted-foreground" />
              <span>{summary.nextMilestone}</span>
            </div>
            <p className="mt-4 text-xs text-muted-foreground">
              Integrado com alertas automáticos do concierge e equipa técnica.
            </p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wide text-muted-foreground">
              Orçamento vs. real
            </p>
            <div className="mt-2 text-sm text-muted-foreground">
              <div>
                Previsto:{" "}
                <span className="font-medium text-foreground">
                  {euroFormatter.format(summary.budget.planned)}
                </span>
              </div>
              <div>
                Real:{" "}
                <span className="font-medium text-foreground">
                  {euroFormatter.format(summary.budget.actual)}
                </span>
              </div>
              <div className={`mt-1 font-medium ${variance.tone}`}>
                {variance.prefix}
                {variance.formatted}
              </div>
            </div>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wide text-muted-foreground">
              Entrega prevista
            </p>
            <div className="mt-2 flex flex-col text-sm text-muted-foreground">
              <span>Arranque: {summary.timeline.start}</span>
              <span>Entrega: {summary.timeline.handover}</span>
              <span className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-primary">
                Fluxo integrado
                <ArrowUpRight className="size-4" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}
