import { createContext, useContext, useEffect, useState } from "react";

export type AppData = {
  overview: {
    summary: string;
    objectives: {
      id: string;
      title: string;
      summary: string;
      details: string;
      icon: string;
    }[];
    kpis: { integracao: number; agentesAtivos: number; digitalizacao: number };
  };
  procurement: {
    pos: {
      id: string;
      fornecedor: string;
      item: string;
      qt: number;
      status: string;
      lead: number;
    }[];
    tracking: { id: string; etapa: string; dia: string }[];
    suppliers: {
      nome: string;
      rating: number;
      certificacoes: string[];
      historico: string;
    }[];
  };
  budget: {
    cashflow: { name: string; value: number }[];
    quarters: { name: string; orc: number; real: number }[];
  };
  ffe: {
    items: {
      id: string;
      name: string;
      type: string;
      fornecedor: string;
      price: number;
      available: boolean;
    }[];
  };
  moodboards: { id: string; name: string; items: number }[];
  works: {
    gantt: { name: string; start: number; end: number }[];
    snagging: { id: string; desc: string; prioridade: string; prazo: string }[];
  };
  client: { sections: { title: string; description: string }[] };
  render: {
    project: string;
    status: string;
    updated_at: string;
    view_modes: string[];
    synced_with: string;
  };
  tasks: {
    title: string;
    assignee: string;
    due: string;
    priority: string;
    status: "Backlog" | "Em Progresso" | "Concluído";
  }[];
  agents: { name: string; role: string; status: string; last_action: string }[];
  concierge: { messages: { role: "user" | "assistant"; text: string }[] };
  communications: {
    scheduled: { title: string; date: string }[];
    recent: { title: string; date: string }[];
  };
  predictive: { label: string; risk: string; confidence: number }[];
  meetings: { actions: { task: string; owner: string; due: string }[] };
  asana: {
    status: string;
    last_sync: string;
    projects: number;
    tasks_synced: number;
  };
  integrations: { name: string; connected: boolean }[];
};

const DataContext = createContext<AppData | null>(null);

export function DataProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<AppData | null>(null);

  useEffect(() => {
    fetch("/data/app.json")
      .then((r) => r.json())
      .then((d) => setData(d as AppData))
      .catch((e) => console.error("Failed to load app data", e));
  }, []);

  if (!data)
    return (
      <div className="p-6 text-sm text-muted-foreground">A carregar dados…</div>
    );
  return <DataContext.Provider value={data}>{children}</DataContext.Provider>;
}

export function useAppData() {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error("useAppData must be used within DataProvider");
  return ctx;
}
