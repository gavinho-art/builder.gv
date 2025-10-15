import AppShell from "@/components/layout/AppShell";
import AgentsHub from "@/components/hub/AgentsHub";
import D5Viewer from "@/components/hub/D5Viewer";
import Kanban from "@/components/hub/Kanban";

export default function Hub() {
  return (
    <AppShell>
      <div className="mb-6">
        <h1 className="text-2xl font-semibold tracking-tight">
          Gavinho Intelligence & Project Hub
        </h1>
        <p className="text-sm text-muted-foreground">
          Dashboard integrado: IA, D5 Render e Gestão de Projetos.
        </p>
      </div>
      <div className="grid gap-8">
        <AgentsHub />
        <D5Viewer />
        <Kanban />
      </div>
    </AppShell>
  );
}
