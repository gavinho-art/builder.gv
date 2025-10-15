import AppShell from "@/components/layout/AppShell";
import AgentDetail from "@/components/agents/AgentDetail";
import { Card } from "@/components/ui/card";
import { useAppData } from "@/lib/data";
import { Button } from "@/components/ui/button";

export default function Agents_Obra() {
  const { works } = useAppData();
  return (
    <AppShell>
      <h1 className="text-2xl font-semibold tracking-tight mb-2">
        Agente de Obra
      </h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 grid gap-4">
          <AgentDetail name="Obra" />
          <Card className="p-4">
            <div className="text-sm text-muted-foreground mb-2">
              Snagging recente
            </div>
            <div className="grid gap-2 text-sm">
              {works.snagging.map((s) => (
                <div key={s.id} className="flex items-center gap-2">
                  <div className="px-2 py-0.5 rounded bg-secondary text-xs">
                    {s.id}
                  </div>
                  <div className="flex-1">{s.desc}</div>
                  <div className="text-xs">{s.prazo}</div>
                </div>
              ))}
            </div>
          </Card>
        </div>
        <Card className="p-4">
          <div className="text-sm text-muted-foreground mb-2">Treino</div>
          <p className="text-sm mb-3">
            Importe novos dados internos para treinar o agente.
          </p>
          <div className="flex gap-2">
            <Button variant="secondary">Upload documentos</Button>
            <Button>Treinar agente</Button>
          </div>
        </Card>
      </div>
    </AppShell>
  );
}
