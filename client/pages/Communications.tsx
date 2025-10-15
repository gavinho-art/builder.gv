import AppShell from "@/components/layout/AppShell";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useAppData } from "@/lib/data";
import { exportToCsv } from "@/lib/export";

export default function Communications() {
  const { communications } = useAppData();
  const exportScheduled = () =>
    exportToCsv("comunicacoes_agendadas", [
      ["Título", "Data"],
      ...communications.scheduled.map((c) => [c.title, c.date]),
    ]);
  const exportRecent = () =>
    exportToCsv("comunicacoes_recentes", [
      ["Título", "Data"],
      ...communications.recent.map((c) => [c.title, c.date]),
    ]);
  return (
    <AppShell>
      <h1 className="text-2xl font-semibold tracking-tight mb-2">
        Comunicações Automatizadas
      </h1>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card className="p-4">
          <div className="flex items-center justify-between mb-2">
            <div className="font-medium">Agendadas</div>
            <Button variant="outline" onClick={exportScheduled}>
              Exportar Excel
            </Button>
          </div>
          <ul className="text-sm space-y-1">
            {communications.scheduled.map((c, i) => (
              <li key={i}>
                {c.title}{" "}
                <span className="text-muted-foreground">• {c.date}</span>
              </li>
            ))}
          </ul>
        </Card>
        <Card className="p-4">
          <div className="flex items-center justify-between mb-2">
            <div className="font-medium">Recentes</div>
            <Button variant="outline" onClick={exportRecent}>
              Exportar Excel
            </Button>
          </div>
          <ul className="text-sm space-y-1">
            {communications.recent.map((c, i) => (
              <li key={i}>
                {c.title}{" "}
                <span className="text-muted-foreground">• {c.date}</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </AppShell>
  );
}
