import AppShell from "@/components/layout/AppShell";
import { Card } from "@/components/ui/card";
import { useAppData } from "@/lib/data";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  BarChart,
  Bar,
} from "recharts";
import { Button } from "@/components/ui/button";
import { exportToCsv } from "@/lib/export";

export default function Reports() {
  const { budget, predictive } = useAppData();
  const exportCashflow = () =>
    exportToCsv("cashflow", [
      ["Mês", "Valor"],
      ...budget.cashflow.map((d) => [d.name, d.value]),
    ]);
  const exportQuarters = () =>
    exportToCsv("orcamento_vs_real", [
      ["Q", "Orçamento", "Real"],
      ...budget.quarters.map((d) => [d.name, d.orc, d.real]),
    ]);

  return (
    <AppShell>
      <h1 className="text-2xl font-semibold tracking-tight mb-2">
        Reporting & Inteligência
      </h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="p-4 lg:col-span-2">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm text-muted-foreground">Cash‑flow</div>
            <Button variant="outline" onClick={exportCashflow}>
              Exportar Excel
            </Button>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={budget.cashflow}>
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke="hsl(var(--brand))"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>
        <Card className="p-4">
          <div className="text-sm text-muted-foreground mb-2">
            Preditivo (IA)
          </div>
          <ul className="text-sm space-y-1">
            {predictive.map((p, i) => (
              <li key={i} className="flex items-center justify-between">
                <span>{p.label}</span>
                <span
                  className={
                    p.risk === "alto"
                      ? "text-red-600"
                      : p.risk === "médio"
                        ? "text-amber-600"
                        : "text-emerald-600"
                  }
                >
                  {p.risk} ({Math.round(p.confidence * 100)}%)
                </span>
              </li>
            ))}
          </ul>
        </Card>
        <Card className="p-4 lg:col-span-3">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm text-muted-foreground">
              Orçamento vs Real
            </div>
            <Button variant="outline" onClick={exportQuarters}>
              Exportar Excel
            </Button>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={budget.quarters}>
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="orc" fill="#94a3b8" name="Orçamento" />
                <Bar dataKey="real" fill="hsl(var(--brand))" name="Real" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
    </AppShell>
  );
}
