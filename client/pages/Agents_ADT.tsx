import AppShell from "@/components/layout/AppShell";
import AgentDetail from "@/components/agents/AgentDetail";

export default function Agents_ADT() {
  return (
    <AppShell>
      <h1 className="text-2xl font-semibold tracking-tight mb-2">
        Agente ADT (Licenciamento)
      </h1>
      <AgentDetail name="ADT" />
    </AppShell>
  );
}
