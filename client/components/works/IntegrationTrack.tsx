import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { AppData } from "@/lib/data";

const statusPalette: Record<string, { label: string; variant: string }> = {
  ativo: {
    label: "Ativo",
    variant: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  },
  "em análise": {
    label: "Em análise",
    variant: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
  },
  planeado: {
    label: "Planeado",
    variant: "bg-primary/10 text-primary",
  },
  beta: {
    label: "Beta",
    variant: "bg-brand/10 text-brand-foreground",
  },
};

type IntegrationTrackProps = {
  integrations: AppData["works"]["integrations"];
};

export function IntegrationTrack({ integrations }: IntegrationTrackProps) {
  return (
    <section className="space-y-4">
      <header>
        <h2 className="text-lg font-semibold">Integrações Orquestradas</h2>
        <p className="text-sm text-muted-foreground">
          O Agente Integrador mantém sincronização contínua entre sistemas
          críticos, garantindo dados fiáveis sem dependência de consultas
          externas.
        </p>
      </header>
      <Card className="p-0">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Sistema</TableHead>
              <TableHead>Escopo</TableHead>
              <TableHead>Responsável</TableHead>
              <TableHead className="w-32">Estado</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {integrations.map((integration) => {
              const token =
                statusPalette[integration.status] ?? statusPalette.planeado;
              return (
                <TableRow key={integration.name}>
                  <TableCell className="font-medium">
                    {integration.name}
                  </TableCell>
                  <TableCell>{integration.scope}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {integration.owner}
                  </TableCell>
                  <TableCell>
                    <Badge className={`text-xs ${token.variant}`}>
                      {token.label}
                    </Badge>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </Card>
    </section>
  );
}
