import { Card } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useAppData } from "@/lib/data";

export function ProcurementTable({ compact = false }: { compact?: boolean }) {
  const { procurement } = useAppData();
  const rows = procurement.pos;
  return (
    <Card className="p-4">
      <div className="mb-2 text-sm text-muted-foreground">Purchase Orders</div>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>PO</TableHead>
            <TableHead>Fornecedor</TableHead>
            <TableHead>Item</TableHead>
            <TableHead>Qt</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Lead time</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.slice(0, compact ? 3 : rows.length).map((r) => (
            <TableRow key={r.id}>
              <TableCell className="font-medium">{r.id}</TableCell>
              <TableCell>{r.fornecedor}</TableCell>
              <TableCell>{r.item}</TableCell>
              <TableCell>{r.qt}</TableCell>
              <TableCell>
                <span
                  className={
                    r.status === "Atraso"
                      ? "text-destructive"
                      : r.status === "Recebido"
                        ? "text-emerald-600"
                        : r.status === "Pendente"
                          ? "text-amber-600"
                          : "text-foreground"
                  }
                >
                  {r.status}
                </span>
              </TableCell>
              <TableCell>{r.lead ? `${r.lead} dias` : "—"}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Card>
  );
}
