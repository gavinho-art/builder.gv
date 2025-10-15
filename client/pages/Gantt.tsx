import AppShell from "@/components/layout/AppShell";
import GanttMini from "@/components/dashboard/GanttMini";
import { useAppData } from "@/lib/data";

export default function Gantt() {
  const { works } = useAppData();
  const tasks = works.gantt;
  return (
    <AppShell>
      <h1 className="text-2xl font-semibold tracking-tight mb-2">
        Cronograma (Gantt)
      </h1>
      <GanttMini tasks={tasks} />
    </AppShell>
  );
}
