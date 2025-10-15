import AppShell from "@/components/layout/AppShell";
import { Card } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import Rating from "@/components/dashboard/Rating";
import { useAppData } from "@/lib/data";

export default function Suppliers() {
  const { procurement } = useAppData();
  const data = procurement.suppliers;
  return (
    <AppShell>
      <h1 className="text-2xl font-semibold tracking-tight mb-2">
        Fornecedores
      </h1>
      <Card className="p-0 overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Fornecedor</TableHead>
              <TableHead>Rating</TableHead>
              <TableHead>Certificações</TableHead>
              <TableHead>Histórico</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map((r) => (
              <TableRow key={r.nome}>
                <TableCell className="font-medium">{r.nome}</TableCell>
                <TableCell>
                  <Rating value={r.rating} />
                </TableCell>
                <TableCell>{r.certificacoes.join(", ")}</TableCell>
                <TableCell>{r.historico}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </AppShell>
  );
}
