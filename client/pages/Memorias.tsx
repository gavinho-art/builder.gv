import AppShell from "@/components/layout/AppShell";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function Memorias() {
  return (
    <AppShell>
      <h1 className="text-2xl font-semibold tracking-tight mb-2">
        Memórias Descritivas & Conceptuais
      </h1>
      <p className="text-sm text-muted-foreground mb-4">
        Editor com templates, sugestão por IA (Agente Criativo) e checklist ADT.
      </p>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="p-4 lg:col-span-2">
          <div className="flex items-center gap-2 mb-3">
            <Select>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Template" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="residencial">Residencial</SelectItem>
                <SelectItem value="comercial">Comercial</SelectItem>
                <SelectItem value="hospitality">Hospitality</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="secondary">Sugestão por IA</Button>
            <Button>Exportar PDF</Button>
          </div>
          <div
            contentEditable
            className="min-h-64 rounded border p-3 focus:outline-none"
          >
            <h2>Introdução</h2>
            <p>
              Descreva o conceito, materiais e requisitos técnicos do projecto…
            </p>
            <h2>Especificações</h2>
            <ul>
              <li>Acabamentos</li>
              <li>Iluminação</li>
              <li>Instalações</li>
            </ul>
          </div>
        </Card>
        <Card className="p-4">
          <div className="font-medium mb-2">Checklist ADT</div>
          <ul className="space-y-2 text-sm">
            <li>
              <input type="checkbox" className="mr-2" /> RJUE
            </li>
            <li>
              <input type="checkbox" className="mr-2" /> RGEU
            </li>
            <li>
              <input type="checkbox" className="mr-2" /> RGIE
            </li>
            <li>
              <input type="checkbox" className="mr-2" /> Acessibilidades
            </li>
          </ul>
        </Card>
      </div>
    </AppShell>
  );
}
