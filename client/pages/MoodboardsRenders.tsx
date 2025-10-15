import AppShell from "@/components/layout/AppShell";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import { useAppData } from "@/lib/data";

export default function MoodboardsRenders() {
  const { moodboards } = useAppData();
  return (
    <AppShell>
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Moodboards & Renders
          </h1>
          <p className="text-sm text-muted-foreground">
            Upload, geração por IA e renderização em tempo real via D5, com VR.
          </p>
        </div>
        <div className="flex gap-2">
          <Input type="file" multiple className="max-w-xs" />
          <Button variant="secondary">Gerar por IA</Button>
          <Button>Render D5</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {moodboards.map((m) => (
          <Card key={m.id} className="p-4">
            <div className="h-28 rounded bg-secondary mb-3" />
            <div className="font-medium">{m.name}</div>
            <div className="text-xs text-muted-foreground">{m.items} itens</div>
            <div className="mt-3 flex gap-2">
              <Button variant="secondary">Comparar versões</Button>
              <Button>Exportar</Button>
            </div>
          </Card>
        ))}
      </div>

      <Card className="p-4">
        <div className="text-sm text-muted-foreground mb-2">
          Timeline de versões
        </div>
        <div className="flex flex-wrap gap-2">
          {new Array(8).fill(0).map((_, i) => (
            <div key={i} className="px-3 py-1 rounded bg-secondary text-xs">
              v{i + 1}
            </div>
          ))}
        </div>
      </Card>
    </AppShell>
  );
}
