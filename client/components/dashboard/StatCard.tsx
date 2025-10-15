import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { ReactNode } from "react";

export function StatCard({
  title,
  value,
  delta,
  icon,
  className,
}: {
  title: string;
  value: string;
  delta?: string;
  icon?: ReactNode;
  className?: string;
}) {
  return (
    <Card className={cn("p-4 flex items-center gap-4", className)}>
      <div className="size-10 rounded-md bg-primary/10 text-primary flex items-center justify-center">
        {icon}
      </div>
      <div className="flex-1">
        <div className="text-sm text-muted-foreground">{title}</div>
        <div className="text-2xl font-semibold leading-tight">{value}</div>
      </div>
      {delta ? (
        <div
          className={
            "text-xs px-2 py-1 rounded bg-accent text-accent-foreground"
          }
        >
          {delta}
        </div>
      ) : null}
    </Card>
  );
}
