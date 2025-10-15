import { useAppData } from "@/lib/data";
import { Card } from "@/components/ui/card";

export default function AgentDetail({ name }: { name: string }) {
  const { agents } = useAppData();
  const agent = agents.find((a) => a.name === name);
  if (!agent)
    return (
      <div className="text-sm text-muted-foreground">
        Agente não encontrado.
      </div>
    );
  return (
    <div className="grid gap-3">
      <Card className="p-4">
        <div className="flex items-start justify-between">
          <div>
            <div className="text-lg font-semibold">{agent.name}</div>
            <div className="text-sm text-muted-foreground">{agent.role}</div>
          </div>
          <div className="text-xs px-2 py-1 rounded bg-secondary">
            {agent.status}
          </div>
        </div>
        <div className="mt-2 text-sm">
          Última ação:{" "}
          <span className="text-muted-foreground">{agent.last_action}</span>
        </div>
      </Card>
      <Card className="p-4">
        <div className="text-sm text-muted-foreground mb-2">Logs recentes</div>
        <ul className="text-sm list-disc pl-5 space-y-1">
          <li>Execução concluída</li>
          <li>Tarefa iniciada</li>
          <li>Input validado</li>
        </ul>
      </Card>
    </div>
  );
}
