"use client";

import { ReactNode } from "react";
import { useDashboardLayout } from "@/components/layout-provider";
import { layoutConfig, type WidgetKey } from "@/config/dashboard-layouts";
import { cn } from "@/lib/utils";

interface DashboardGridProps {
  eventSlot: ReactNode;
  noteSlot: ReactNode;
  todoSlot: ReactNode;
  calendarSlot: ReactNode;
  profileSlot: ReactNode;
  cycleSlot: ReactNode;
  dateIdeasSlot: ReactNode;
}

export function DashboardGrid(props: DashboardGridProps) {
  const { layout } = useDashboardLayout();
  const config = layoutConfig[layout] ?? layoutConfig.default;

  const slots: { key: WidgetKey; node: ReactNode }[] = [
    { key: "closestEvent", node: props.eventSlot },
    { key: "loveNote", node: props.noteSlot },
    { key: "todo", node: props.todoSlot },
    { key: "calendar", node: props.calendarSlot },
    { key: "profile", node: props.profileSlot },
    { key: "cycle", node: props.cycleSlot },
    { key: "dateIdeas", node: props.dateIdeasSlot },
  ];

  return (
    <div className="gap-4 grid grid-cols-12 grid-flow-dense auto-rows-min">
      {slots.map(({ key, node }) => (
        <div key={key} className={cn("min-w-0 transition-all duration-300", config[key])}>
          <div className="*:h-full size-full">{node}</div>
        </div>
      ))}
    </div>
  );
}