import { Card } from "@/components/ui/card";
import type { AppData } from "@/lib/data";
import { CheckCircle2 } from "lucide-react";

type ModuleShowcaseProps = {
  modules: AppData["works"]["modules"];
};

export function ModuleShowcase({ modules }: ModuleShowcaseProps) {
  return (
    <section className="space-y-4">
      <header>
        <h2 className="text-lg font-semibold">Ecossistema Operacional</h2>
        <p className="text-sm text-muted-foreground">
          Os módulos trabalham em conjunto, partilhando dados através do Agente
          Integrador e garantindo visão ponta-a-ponta.
        </p>
      </header>
      <div className="grid gap-4 lg:grid-cols-2 xl:grid-cols-3">
        {modules.map((module) => (
          <Card key={module.name} className="flex h-full flex-col gap-4 p-5">
            <div>
              <h3 className="text-base font-semibold leading-tight">
                {module.name}
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                {module.description}
              </p>
            </div>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {module.capabilities.map((capability) => (
                <li key={capability} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 size-4 text-brand" />
                  <span>{capability}</span>
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </div>
    </section>
  );
}
