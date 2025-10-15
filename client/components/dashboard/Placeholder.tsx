import AppShell from "@/components/layout/AppShell";
import { Card } from "@/components/ui/card";
import { ReactNode } from "react";

export default function Placeholder({
  title,
  description,
  extra,
}: {
  title: string;
  description: string;
  extra?: ReactNode;
}) {
  return (
    <AppShell>
      <h1 className="text-2xl font-semibold tracking-tight mb-2">{title}</h1>
      <p className="text-sm text-muted-foreground mb-4">{description}</p>
      {extra ? (
        <div className="grid gap-4">{extra}</div>
      ) : (
        <Card className="p-6 text-sm text-muted-foreground">
          Defina os campos, filtros e integrações que deseja e eu completo esta
          vista com pixel‑perfeição.
        </Card>
      )}
    </AppShell>
  );
}
