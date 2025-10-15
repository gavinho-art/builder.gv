import AppShell from "@/components/layout/AppShell";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function DiarioObra() {
  return (
    <AppShell>
      <h1 className="text-2xl font-semibold tracking-tight mb-2">
        Registo Diário de Obra
      </h1>
      <Card className="p-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <Input type="date" />
          <Input placeholder="Local / Frente de Obra" />
          <Input type="file" multiple />
        </div>
        <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-3">
          {new Array(6).fill(0).map((_, i) => (
            <div key={i} className="aspect-square rounded bg-secondary" />
          ))}
        </div>
      </Card>
    </AppShell>
  );
}
