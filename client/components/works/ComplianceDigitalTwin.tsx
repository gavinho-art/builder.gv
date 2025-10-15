import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import type { AppData } from "@/lib/data";
import { Link } from "react-router-dom";

const focusPalette = [
  "bg-primary/10 text-primary",
  "bg-brand/10 text-brand-foreground",
  "bg-secondary/20 text-secondary-foreground",
  "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  "bg-sky-500/10 text-sky-600 dark:text-sky-400",
];

type ComplianceDigitalTwinProps = {
  compliance: AppData["works"]["compliance"];
  digitalTwin: AppData["works"]["digitalTwin"];
  snagging: AppData["works"]["snagging"];
};

export function ComplianceDigitalTwin({
  compliance,
  digitalTwin,
  snagging,
}: ComplianceDigitalTwinProps) {
  return (
    <section className="grid gap-4 lg:grid-cols-3">
      <Card className="flex flex-col gap-3 p-6">
        <header>
          <h3 className="text-base font-semibold leading-tight">
            Conformidade e legislação
          </h3>
          <p className="text-sm text-muted-foreground">
            O Agente ADT opera sobre base jurídica portuguesa carregada
            internamente, garantindo conformidade sem recorrer à internet.
          </p>
        </header>
        <div className="flex flex-wrap gap-2">
          {compliance.focus.map((item, index) => (
            <Badge
              key={item}
              className={`${focusPalette[index % focusPalette.length]} text-xs`}
            >
              {item}
            </Badge>
          ))}
        </div>
        <div className="text-sm text-muted-foreground">
          <strong className="text-foreground">Responsável:</strong>{" "}
          {compliance.owner}
        </div>
        <p className="text-sm text-muted-foreground">{compliance.notes}</p>
        <Link
          to="/agents/adt"
          className="mt-auto inline-flex items-center text-sm font-medium text-primary"
        >
          Consultar agente ADT →
        </Link>
      </Card>

      <Card className="flex flex-col gap-3 p-6">
        <header>
          <h3 className="text-base font-semibold leading-tight">
            Digital Twin e visualização
          </h3>
          <p className="text-sm text-muted-foreground">
            O D5 Render é o motor oficial, com sincronização contínua dos
            modelos BIM e disponibilização em VR, 4K e 16K.
          </p>
        </header>
        <ul className="space-y-2 text-sm text-muted-foreground">
          {digitalTwin.capabilities.map((item) => (
            <li key={item} className="flex items-start gap-2">
              <span className="mt-1 size-2 rounded-full bg-primary" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <div className="text-sm text-muted-foreground">
          <strong className="text-foreground">Sincroniza com:</strong>{" "}
          {digitalTwin.sync.join(", ")}
        </div>
        <p className="text-sm text-muted-foreground">{digitalTwin.notes}</p>
        <Link
          to="/vr-ar"
          className="mt-auto inline-flex items-center text-sm font-medium text-primary"
        >
          Abrir experiência VR/AR →
        </Link>
      </Card>

      <Card className="flex flex-col gap-3 p-6">
        <header>
          <h3 className="text-base font-semibold leading-tight">
            Snagging & não conformidades
          </h3>
          <p className="text-sm text-muted-foreground">
            Registos capturados via Teams/OneDrive e tratados pelo Agente de
            Obra para gerar relatórios automáticos.
          </p>
        </header>
        <ul className="space-y-3 text-sm text-muted-foreground">
          {snagging.slice(0, 4).map((item) => (
            <li
              key={item.id}
              className="rounded-md border border-border/60 p-3"
            >
              <div className="flex items-center justify-between text-xs uppercase tracking-wide text-muted-foreground">
                <span>{item.id}</span>
                <span>{item.prazo}</span>
              </div>
              <p className="mt-1 text-sm text-foreground">{item.desc}</p>
              <Badge className="mt-2 bg-rose-500/10 text-rose-600 dark:text-rose-400">
                Prioridade {item.prioridade}
              </Badge>
            </li>
          ))}
        </ul>
        <Link
          to="/snagging"
          className="mt-auto inline-flex items-center text-sm font-medium text-primary"
        >
          Abrir snagging completo →
        </Link>
      </Card>
    </section>
  );
}
