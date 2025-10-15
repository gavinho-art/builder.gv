import AppShell from "@/components/layout/AppShell";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { exportToCsv } from "@/lib/export";

export default function Relatorios() {
  const [reports, setReports] = useState<
    { title: string; date: string; type: string }[]
  >([
    { title: "Relatório Diário – Obra", date: "2025-10-10", type: "Diário" },
    {
      title: "Relatório Semanal – Procurement",
      date: "2025-10-09",
      type: "Semanal",
    },
  ]);
  const exportExcel = () =>
    exportToCsv("relatorios", [
      ["Título", "Data", "Tipo"],
      ...reports.map((r) => [r.title, r.date, r.type]),
    ]);
  const addReport = () =>
    setReports([
      {
        title: `Relatório ${Date.now()}`,
        date: new Date().toISOString().slice(0, 10),
        type: "Manual",
      },
      ...reports,
    ]);
  return (
    <AppShell>
      <div className="mb-3 flex items-center justify-between">
        <h1 className="text-2xl font-semibold tracking-tight">
          Relatórios Automáticos
        </h1>
        <div className="flex gap-2">
          <Button variant="secondary" onClick={addReport}>
            Gerar Novo
          </Button>
          <Button variant="outline" onClick={exportExcel}>
            Exportar Excel
          </Button>
        </div>
      </div>
      <Card className="p-0 overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left bg-secondary">
              <th className="p-2">Título</th>
              <th className="p-2">Data</th>
              <th className="p-2">Tipo</th>
              <th className="p-2">Ações</th>
            </tr>
          </thead>
          <tbody>
            {reports.map((r, i) => (
              <tr key={i} className="border-t">
                <td className="p-2">{r.title}</td>
                <td className="p-2">{r.date}</td>
                <td className="p-2">{r.type}</td>
                <td className="p-2">
                  <button className="underline text-xs">
                    Enviar para cliente
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </AppShell>
  );
}
