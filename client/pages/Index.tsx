import AppShell from "@/components/layout/AppShell";
import { StatCard } from "@/components/dashboard/StatCard";
import { RevenueChart } from "@/components/dashboard/RevenueChart";
import { ProcurementTable } from "@/components/dashboard/ProcurementTable";
import EcosystemIllustration from "@/components/dashboard/EcosystemIllustration";
import ObjectiveItem from "@/components/dashboard/ObjectiveItem";
import KpiStat from "@/components/dashboard/KpiStat";
import { useAppData } from "@/lib/data";
import {
  PackageCheck,
  Wallet,
  CalendarCheck2,
  Users,
  Database,
  CheckCircle2,
} from "lucide-react";

export default function Index() {
  const { overview } = useAppData();
  const iconMap: Record<string, JSX.Element> = {
    wallet: <Wallet size={16} />,
    check: <CheckCircle2 size={16} />,
    users: <Users size={16} />,
    database: <Database size={16} />,
  };

  return (
    <AppShell>
      {/* Visão Geral */}
      <section className="mb-8 grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight mb-2">
            Visão Geral
          </h1>
          <p className="text-sm text-muted-foreground mb-4">
            {overview.summary}
          </p>
        </div>
        <div className="lg:justify-self-end">
          <EcosystemIllustration />
        </div>
      </section>

      {/* Objetivos Principais */}
      <section className="mb-8">
        <h2 className="text-lg font-semibold mb-3">Objetivos Principais</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
          {overview.objectives.map((o) => (
            <ObjectiveItem
              key={o.id}
              icon={iconMap[o.icon] ?? <Users size={16} />}
              title={o.title}
              summary={o.summary}
              details={o.details}
            />
          ))}
        </div>
      </section>

      {/* KPIs */}
      <section className="mb-8">
        <h2 className="text-lg font-semibold mb-3">Indicadores estratégicos</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <KpiStat
            label="Integração de sistemas"
            value={`${overview.kpis.integracao}%`}
            percent={overview.kpis.integracao}
          />
          <KpiStat
            label="Agentes ativos"
            value={`${overview.kpis.agentesAtivos}`}
            percent={100}
          />
          <KpiStat
            label="Digitalização de processos"
            value={`${overview.kpis.digitalizacao}%`}
            percent={overview.kpis.digitalizacao}
          />
        </div>
      </section>

      {/* Resumo operacional */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        <StatCard
          title="POs em curso"
          value="24"
          delta="+3 esta semana"
          icon={<PackageCheck className="size-5" />}
        />
        <StatCard
          title="Cash‑flow (30d)"
          value="€ 642k"
          delta="+7%"
          icon={<Wallet className="size-5" />}
        />
        <StatCard
          title="Tarefas concluídas"
          value="128"
          delta="+12%"
          icon={<CalendarCheck2 className="size-5" />}
        />
        <StatCard
          title="Satisfação cliente"
          value="9.4/10"
          icon={<Users className="size-5" />}
        />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <div className="xl:col-span-2">
          <RevenueChart />
        </div>
        <div className="xl:col-span-1">
          <ProcurementTable compact />
        </div>
      </div>
    </AppShell>
  );
}
