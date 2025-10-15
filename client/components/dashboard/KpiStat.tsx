import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

export default function KpiStat({
  label,
  value,
  percent,
}: {
  label: string;
  value: string;
  percent: number;
}) {
  return (
    <Card className="p-4">
      <div className="flex items-center justify-between mb-2">
        <div className="text-sm text-muted-foreground">{label}</div>
        <div className="text-sm font-medium">{value}</div>
      </div>
      <Progress value={percent} />
    </Card>
  );
}
