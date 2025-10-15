import AppShell from "@/components/layout/AppShell";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import BeforeAfter from "@/components/dashboard/BeforeAfter";

export default function ReviewDrawings() {
  return (
    <AppShell>
      <h1 className="text-2xl font-semibold tracking-tight mb-2">
        Revisão de Desenhos com IA
      </h1>
      <p className="text-sm text-muted-foreground mb-4">
        Compare versões, destaque alterações e gere relatórios de clashes.
      </p>
      <Card className="p-4 mb-4 grid grid-cols-1 md:grid-cols-2 gap-3 items-center">
        <div className="space-y-2">
          <div className="text-sm font-medium">Versão anterior</div>
          <Input type="file" />
        </div>
        <div className="space-y-2">
          <div className="text-sm font-medium">Nova versão</div>
          <Input type="file" />
        </div>
      </Card>
      <BeforeAfter before="/placeholder.svg" after="/placeholder.svg" />
    </AppShell>
  );
}
