import AppShell from "@/components/layout/AppShell";
import { Card } from "@/components/ui/card";
import { useAppData } from "@/lib/data";
import { Button } from "@/components/ui/button";

export default function Integrations() {
  const { integrations } = useAppData();
  return (
    <AppShell>
      <h1 className="text-2xl font-semibold tracking-tight mb-2">
        Integrações
      </h1>
      <Card className="p-4 grid gap-2 max-w-xl">
        {integrations.map((i) => (
          <div key={i.name} className="flex items-center justify-between">
            <div className="text-sm">{i.name}</div>
            <Button variant={i.connected ? "secondary" : "default"}>
              {i.connected ? "Desconectar" : "Conectar"}
            </Button>
          </div>
        ))}
      </Card>
    </AppShell>
  );
}
