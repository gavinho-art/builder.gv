import AppShell from "@/components/layout/AppShell";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";
import { useAppData } from "@/lib/data";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export default function Settings() {
  const { integrations } = useAppData();
  const [brand, setBrand] = useState({
    logo: "",
    color: "#C9A227",
    font: "Inter",
  });

  return (
    <AppShell>
      <h1 className="text-2xl font-semibold tracking-tight mb-2">
        Configurações
      </h1>
      <Tabs defaultValue="rbac">
        <TabsList>
          <TabsTrigger value="rbac">Usuários & Permissões</TabsTrigger>
          <TabsTrigger value="integrations">Integrações</TabsTrigger>
          <TabsTrigger value="branding">Branding</TabsTrigger>
          <TabsTrigger value="logs">Logs</TabsTrigger>
        </TabsList>
        <TabsContent value="rbac">
          <Card className="p-4">
            Gerir utilizadores, equipas e permissões (RBAC).
          </Card>
        </TabsContent>
        <TabsContent value="integrations">
          <Card className="p-4 grid gap-2">
            {integrations.map((i) => (
              <div key={i.name} className="flex items-center justify-between">
                <div className="text-sm">{i.name}</div>
                <Button variant={i.connected ? "secondary" : "default"}>
                  {i.connected ? "Desconectar" : "Conectar"}
                </Button>
              </div>
            ))}
          </Card>
        </TabsContent>
        <TabsContent value="branding">
          <Card className="p-4 grid gap-2 max-w-md">
            <input
              className="rounded border px-2 py-1"
              placeholder="Logo URL"
              value={brand.logo}
              onChange={(e) => setBrand({ ...brand, logo: e.target.value })}
            />
            <div className="flex items-center gap-2">
              <span className="text-sm w-24">Cor primária</span>
              <input
                type="color"
                value={brand.color}
                onChange={(e) => setBrand({ ...brand, color: e.target.value })}
              />
            </div>
            <input
              className="rounded border px-2 py-1"
              placeholder="Fonte"
              value={brand.font}
              onChange={(e) => setBrand({ ...brand, font: e.target.value })}
            />
            <Button>Guardar</Button>
          </Card>
        </TabsContent>
        <TabsContent value="logs">
          <Card className="p-4">Logs de segurança e auditoria.</Card>
        </TabsContent>
      </Tabs>
    </AppShell>
  );
}
