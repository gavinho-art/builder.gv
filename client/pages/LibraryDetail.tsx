import AppShell from "@/components/layout/AppShell";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { useParams, Link } from "react-router-dom";
import { useAppData } from "@/lib/data";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog";

export default function LibraryDetail() {
  const { id } = useParams();
  const { ffe } = useAppData();
  const item = ffe.items.find((i) => i.id === id);
  if (!item)
    return (
      <AppShell>
        <div className="p-6 text-sm text-muted-foreground">
          Item não encontrado.
        </div>
      </AppShell>
    );

  return (
    <AppShell>
      <div className="mb-3 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">{item.name}</h1>
          <p className="text-sm text-muted-foreground">
            {item.type} • {item.fornecedor}
          </p>
        </div>
        <div className="flex gap-2">
          <Link to={`/library/${item.id}/edit`}>
            <Button variant="secondary">Editar</Button>
          </Link>
          <Button>Duplicar</Button>
          <Button variant="outline">Exportar</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="p-0 overflow-hidden lg:col-span-2">
          <div className="bg-black/80 aspect-video w-full flex items-center justify-center text-white text-sm">
            D5 Viewer (mock)
          </div>
        </Card>
        <Card className="p-4">
          <div className="text-sm text-muted-foreground mb-2">Ações</div>
          <Dialog>
            <DialogTrigger asChild>
              <Button>Adicionar ao Projeto</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Adicionar ao Projeto</DialogTitle>
                <DialogDescription>
                  Selecione projeto, quantidade e observações.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-2 text-sm">
                <input
                  className="rounded border px-2 py-1"
                  placeholder="Projeto"
                />
                <input
                  className="rounded border px-2 py-1"
                  placeholder="Quantidade"
                  type="number"
                />
                <textarea
                  className="rounded border px-2 py-1"
                  placeholder="Observações"
                />
                <div className="flex justify-end gap-2">
                  <Button variant="secondary">Cancelar</Button>
                  <Button>Adicionar</Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </Card>
      </div>

      <Tabs defaultValue="geral" className="mt-4">
        <TabsList>
          <TabsTrigger value="geral">Geral</TabsTrigger>
          <TabsTrigger value="fornecedores">Fornecedores</TabsTrigger>
          <TabsTrigger value="docs">Documentação</TabsTrigger>
          <TabsTrigger value="bim">Compatibilidade BIM</TabsTrigger>
        </TabsList>
        <TabsContent value="geral">
          <Card className="p-4">Informações descritivas e imagens.</Card>
        </TabsContent>
        <TabsContent value="fornecedores">
          <Card className="p-4">
            Histórico de preços, lead times e avaliação.
          </Card>
        </TabsContent>
        <TabsContent value="docs">
          <Card className="p-4">PDFs técnicos e fichas.</Card>
        </TabsContent>
        <TabsContent value="bim">
          <Card className="p-4">IFC ID, Revit mapping.</Card>
        </TabsContent>
      </Tabs>
    </AppShell>
  );
}
