import AppShell from "@/components/layout/AppShell";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useAppData } from "@/lib/data";

export default function AsanaSync() {
  const { asana, tasks } = useAppData();
  const imported = tasks;
  return (
    <AppShell>
      <div className="mb-3 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Asana</h1>
          <p className="text-sm text-muted-foreground">
            Painel de sincronização e tarefas importadas
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary">Configurar API</Button>
          <Button>Sincronizar agora</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-3 mb-4">
        <Card className="p-4">
          <div className="text-sm text-muted-foreground">Status</div>
          <div className="text-sm font-medium">{asana.status}</div>
        </Card>
        <Card className="p-4">
          <div className="text-sm text-muted-foreground">
            Última sincronização
          </div>
          <div className="text-sm font-medium">{asana.last_sync}</div>
        </Card>
        <Card className="p-4">
          <div className="text-sm text-muted-foreground">Projetos</div>
          <div className="text-sm font-medium">{asana.projects}</div>
        </Card>
        <Card className="p-4">
          <div className="text-sm text-muted-foreground">Tarefas</div>
          <div className="text-sm font-medium">{asana.tasks_synced}</div>
        </Card>
      </div>

      <Card className="p-0 overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left bg-secondary">
              <th className="p-2">Título</th>
              <th className="p-2">Responsável</th>
              <th className="p-2">Prazo</th>
              <th className="p-2">Prioridade</th>
              <th className="p-2">Status</th>
            </tr>
          </thead>
          <tbody>
            {imported.map((t, i) => (
              <tr key={i} className="border-t">
                <td className="p-2">{t.title}</td>
                <td className="p-2">{t.assignee}</td>
                <td className="p-2">{t.due}</td>
                <td className="p-2">{t.priority}</td>
                <td className="p-2">{t.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </AppShell>
  );
}
