import AppShell from "@/components/layout/AppShell";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useParams } from "react-router-dom";
import { useAppData } from "@/lib/data";
import { useMemo, useState } from "react";

export default function LibraryEdit() {
  const { id } = useParams();
  const { ffe } = useAppData();
  const existing = useMemo(
    () => ffe.items.find((i) => i.id === id),
    [ffe.items, id],
  );
  const [form, setForm] = useState({
    name: existing?.name ?? "",
    type: existing?.type ?? "",
    fornecedor: existing?.fornecedor ?? "",
    price: existing?.price?.toString() ?? "",
    tagsIA: "",
  });

  return (
    <AppShell>
      <h1 className="text-2xl font-semibold tracking-tight mb-2">
        {existing ? "Editar Produto" : "Novo Produto"}
      </h1>
      <Card className="p-4 grid gap-3 max-w-2xl">
        <input
          className="rounded border px-2 py-1"
          placeholder="Nome"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          className="rounded border px-2 py-1"
          placeholder="Categoria"
          value={form.type}
          onChange={(e) => setForm({ ...form, type: e.target.value })}
        />
        <input
          className="rounded border px-2 py-1"
          placeholder="Fornecedor"
          value={form.fornecedor}
          onChange={(e) => setForm({ ...form, fornecedor: e.target.value })}
        />
        <input
          className="rounded border px-2 py-1"
          placeholder="Preço"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
        />
        <div>
          <div className="text-sm mb-1">Imagens</div>
          <input type="file" multiple />
        </div>
        <div>
          <div className="text-sm mb-1">Tags IA</div>
          <textarea
            className="rounded border px-2 py-1"
            placeholder="A IA analisará as imagens e sugerirá atributos automáticos"
            value={form.tagsIA}
            onChange={(e) => setForm({ ...form, tagsIA: e.target.value })}
          />
        </div>
        <div className="flex gap-2 justify-end">
          <Button variant="secondary">Cancelar</Button>
          <Button>Guardar</Button>
        </div>
      </Card>
    </AppShell>
  );
}
