import AppShell from "@/components/layout/AppShell";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useAppData } from "@/lib/data";

export default function Client() {
  const { client } = useAppData();
  return (
    <AppShell>
      <h1 className="text-2xl font-semibold tracking-tight mb-2">
        Portal do Cliente
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {client.sections.slice(0, 3).map((s, idx) => (
          <Card key={idx} className="p-4">
            <div className="font-medium">{s.title}</div>
            <p className="text-sm text-muted-foreground">{s.description}</p>
          </Card>
        ))}
        <Card className="p-4 md:col-span-2">
          <div className="font-medium mb-2">Atas de Reuniões</div>
          <div className="rounded bg-secondary h-24" />
        </Card>
        <Card className="p-4">
          <div className="font-medium mb-2">Explorar Espaço (VR/AR)</div>
          <Button>Explorar Espaço</Button>
        </Card>
      </div>
    </AppShell>
  );
}
