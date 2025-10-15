import AppShell from "@/components/layout/AppShell";
import AgentDetail from "@/components/agents/AgentDetail";

export default function Agents_Procurement() {
  return (
    <AppShell>
      <h1 className="text-2xl font-semibold tracking-tight mb-2">
        Agente de Procurement
      </h1>
      <AgentDetail name="Procurement" />
    </AppShell>
  );
}
