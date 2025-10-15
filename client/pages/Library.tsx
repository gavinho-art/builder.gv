import AppShell from "@/components/layout/AppShell";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { useState } from "react";

import { useAppData } from "@/lib/data";

export default function Library() {
  const { ffe } = useAppData();
  const items = ffe.items;
  const [query, setQuery] = useState("");
  const [type, setType] = useState<string | undefined>();
  const filtered = items.filter(
    (i) =>
      (!type || i.type === type) &&
      i.name.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <AppShell>
      <div className="mb-4">
        <h1 className="text-2xl font-semibold tracking-tight">
          Biblioteca de Produtos (FF&E)
        </h1>
        <p className="text-sm text-muted-foreground">
          Filtros e integração Archicad/Revit (IFC/CSV). Visualização 3D e
          acções rápidas.
        </p>
      </div>

      <Card className="p-4 mb-4 grid grid-cols-1 md:grid-cols-4 gap-3 items-center">
        <Input
          placeholder="Pesquisar item"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <Select onValueChange={setType}>
          <SelectTrigger>
            <SelectValue placeholder="Tipo" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Mobiliário">Mobiliário</SelectItem>
            <SelectItem value="Iluminação">Iluminação</SelectItem>
            <SelectItem value="Sanitários">Sanitários</SelectItem>
          </SelectContent>
        </Select>
        <div className="flex gap-2">
          <Button variant="secondary">Importar IFC</Button>
          <Button variant="secondary">Importar CSV</Button>
        </div>
        <div className="ml-auto flex gap-2">
          <Button variant="outline">Exportar CSV</Button>
        </div>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {filtered.map((i) => (
          <Card key={i.id} className="p-4">
            <div className="h-32 mb-3 rounded bg-secondary flex items-center justify-center text-xs text-muted-foreground">
              Visualização 3D
            </div>
            <div className="font-medium">{i.name}</div>
            <div className="text-xs text-muted-foreground">
              {i.type} • {i.fornecedor}
            </div>
            <div className="text-sm mt-1">€ {i.price.toLocaleString()}</div>
            <div className="mt-3 flex flex-wrap gap-2">
              <Button variant="secondary">Adicionar ao Moodboard</Button>
              <Button>Criar Pedido</Button>
              <a href={`/library/${i.id}`} className="inline-flex">
                <Button variant="outline">Ver Detalhes</Button>
              </a>
              <a href={`/library/${i.id}/edit`} className="inline-flex">
                <Button variant="outline">Editar</Button>
              </a>
            </div>
          </Card>
        ))}
      </div>
    </AppShell>
  );
}
