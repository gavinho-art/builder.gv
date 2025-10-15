import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Card } from "@/components/ui/card";
import { ReactNode } from "react";

export default function ObjectiveItem({
  icon,
  title,
  summary,
  details,
}: {
  icon: ReactNode;
  title: string;
  summary: string;
  details: string;
}) {
  return (
    <Dialog>
      <Tooltip>
        <Card className="p-4 flex items-start gap-3 cursor-pointer">
          <TooltipTrigger asChild>
            <DialogTrigger asChild>
              <div className="flex items-start gap-3">
                <div className="size-9 shrink-0 rounded-md bg-brand/15 text-brand flex items-center justify-center">
                  {icon}
                </div>
                <div>
                  <div className="font-medium leading-tight">{title}</div>
                  <div className="text-sm text-muted-foreground">{summary}</div>
                </div>
              </div>
            </DialogTrigger>
          </TooltipTrigger>
          <TooltipContent>{summary}</TooltipContent>
        </Card>
      </Tooltip>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{summary}</DialogDescription>
        </DialogHeader>
        <div className="text-sm leading-relaxed whitespace-pre-wrap">
          {details}
        </div>
      </DialogContent>
    </Dialog>
  );
}
