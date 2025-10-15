import AppShell from "@/components/layout/AppShell";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ProcurementTable } from "@/components/dashboard/ProcurementTable";

export default function Procurement() {
  return (
    <AppShell>
      <div className="mb-6 flex items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Procurement</h1>
          <p className="text-sm text-muted-foreground">
            Gestão de fornecedores, POs e lead times
          </p>
        </div>
      </div>

      <Card className="p-4 mb-4 flex items-center gap-2">
        <Input
          placeholder="Pesquisar POs ou fornecedores"
          className="max-w-md"
        />
        <div className="ml-auto flex gap-2">
          <Button variant="secondary">Exportar CSV</Button>
          <Button>Novo PO</Button>
        </div>
      </Card>

      <ProcurementTable />
    </AppShell>
  );
}
