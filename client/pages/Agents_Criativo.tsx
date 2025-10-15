import AppShell from "@/components/layout/AppShell";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export default function Agents_Criativo() {
  const [brief, setBrief] = useState("");
  const [structured, setStructured] = useState("");
  const [versions, setVersions] = useState<string[]>([]);

  const generate = () => {
    const doc = `Objetivos: ${brief.slice(0, 80)}...\nPúblico: premium\nEntregáveis: moodboards, renders, memórias\nReferências: internas`;
    setStructured(doc);
    setVersions((v) => [doc, ...v]);
  };

  return (
    <AppShell>
      <h1 className="text-2xl font-semibold tracking-tight mb-2">
        Criativo & Editorial
      </h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="p-4 lg:col-span-2">
          <div className="text-sm text-muted-foreground mb-2">Briefing</div>
          <textarea
            className="w-full min-h-48 rounded border p-2 text-sm"
            placeholder="Diretrizes, referências e objetivos"
            value={brief}
            onChange={(e) => setBrief(e.target.value)}
          />
          <div className="mt-2 flex gap-2">
            <Button variant="secondary">Upload imagens</Button>
            <Button onClick={generate}>Gerar documento (IA)</Button>
            <Button>Exportar</Button>
          </div>
        </Card>
        <Card className="p-4">
          <div className="text-sm text-muted-foreground mb-2">
            Documento Estruturado
          </div>
          <pre className="text-xs whitespace-pre-wrap">{structured || "—"}</pre>
          <div className="text-sm text-muted-foreground mt-3 mb-1">Versões</div>
          <ul className="text-xs space-y-1">
            {versions.map((v, i) => (
              <li key={i} className="truncate">
                v{i + 1}: {v}
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </AppShell>
  );
}
