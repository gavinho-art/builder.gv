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
    summary: {
      project: string;
      location: string;
      stage: string;
      completion: number;
      leadAgent: string;
      nextMilestone: string;
      budget: { planned: number; actual: number; variance: number };
      timeline: { start: string; handover: string };
      riskLevel: string;
    };
    vision: { headline: string; statement: string };
    objectives: { title: string; description: string }[];
    modules: {
      name: string;
      description: string;
      capabilities: string[];
    }[];
    hybridApproach: {
      title: string;
      steps: { name: string; description: string; status: string }[];
    };
    integrations: {
      name: string;
      scope: string;
      status: string;
      owner: string;
    }[];
    compliance: { owner: string; focus: string[]; notes: string };
    digitalTwin: {
      platform: string;
      capabilities: string[];
      sync: string[];
      notes: string;
    };
    gantt: { name: string; start: number; end: number }[];
    snagging: { id: string; desc: string; prioridade: string; prazo: string }[];
  };
  client: { sections: { title: string; description: string }[] };
  concierge: { messages: { role: "user" | "assistant"; text: string }[] };
  communications: {
    scheduled: { title: string; date: string }[];
    recent: { title: string; date: string }[];
  };
  predictive: {
    label: string;
    risk: string;
    confidence: number;
    impact: string;
    recommendation: string;
    horizon: string;
  }[];
  meetings: { actions: { task: string; owner: string; due: string }[] };
  asana: {
    status: string;
    last_sync: string;
    projects: number;
    tasks_synced: number;
  };
  integrations: { name: string; connected: boolean }[];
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
  reports: {
    id: string;
    title: string;
    type: string;
    cadence: string;
    recipients: string[];
    generatedAt: string;
    nextRun: string;
    status: string;
    owner: string;
  }[];
  agents: { name: string; role: string; status: string; last_action: string }[];
  agentsDetail: {
    integrador: {
      mission: string;
      missionSummary: string;
      metrics: { label: string; value: string; trend: string }[];
      orchestrations: {
        title: string;
        description: string;
        status: string;
        dependentSystems: string[];
      }[];
      automations: { name: string; description: string; cadence: string }[];
      guardrails: string[];
      playbook: { step: string; description: string }[];
      escalation: { label: string; contact: string }[];
    };
    concierge: {
      mission: string;
      missionSummary: string;
      channels: { name: string; description: string }[];
      automations: { name: string; description: string; cadence: string }[];
      serviceMatrix: {
        tier: string;
        responseTime: string;
        deliverables: string[];
      }[];
      sentiment: { label: string; score: number; trend: string };
      knowledgeBase: string[];
      guardrails: string[];
      handover: { scenario: string; procedure: string }[];
      metrics: { label: string; value: string; trend: string }[];
    };
  };
  settings: {
    roles: { name: string; description: string; permissions: string[] }[];
    security: { name: string; enabled: boolean; description: string }[];
    audit: {
      timestamp: string;
      actor: string;
      event: string;
      severity: string;
    }[];
    branding: {
      logo: string;
      palette: { name: string; hex: string }[];
      typography: { usage: string; value: string }[];
      tone: string;
      assets: { label: string; url: string }[];
      notifications: {
        channel: string;
        enabled: boolean;
        template: string;
      }[];
    };
    dataGovernance: {
      policy: string;
      retention: string;
      backups: string;
      residency: string;
    };
  };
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
