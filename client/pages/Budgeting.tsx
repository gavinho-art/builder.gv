import AppShell from "@/components/layout/AppShell";
import { Card } from "@/components/ui/card";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
} from "recharts";
import { useAppData } from "@/lib/data";

export default function Budgeting() {
  const { budget } = useAppData();
  const data = budget.quarters;
  return (
    <AppShell>
      <h1 className="text-2xl font-semibold tracking-tight mb-2">
        Orçamentação em Tempo Real
      </h1>
      <Card className="p-4">
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar
                dataKey="orc"
                fill="hsl(var(--secondary-foreground))"
                name="Orçamento"
              />
              <Bar dataKey="real" fill="hsl(var(--brand))" name="Real" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </AppShell>
  );
}
