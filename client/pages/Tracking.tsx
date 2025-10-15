import AppShell from "@/components/layout/AppShell";
import { Card } from "@/components/ui/card";
import { useAppData } from "@/lib/data";

export default function Tracking() {
  const { procurement } = useAppData();
  const items = procurement.tracking;
  return (
    <AppShell>
      <h1 className="text-2xl font-semibold tracking-tight mb-2">
        Tracking de Encomendas
      </h1>
      <Card className="p-6">
        <ol className="relative border-l pl-6">
          {items.map((i, idx) => (
            <li key={idx} className="mb-6 ml-2">
              <div className="absolute -left-1.5 mt-1 size-3 rounded-full bg-brand" />
              <div className="text-sm font-medium">
                {i.etapa}{" "}
                <span className="text-muted-foreground">• {i.id}</span>
              </div>
              <div className="text-xs text-muted-foreground">{i.dia}</div>
            </li>
          ))}
        </ol>
      </Card>
    </AppShell>
  );
}
