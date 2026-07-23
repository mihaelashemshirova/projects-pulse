import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import type { EntityType, Priority, TruthStatus } from "@/lib/domain";

const typeStyle: Record<EntityType, string> = {
  idea: "bg-amber-50 text-amber-700 ring-amber-200",
  feature: "bg-blue-50 text-blue-700 ring-blue-200",
  task: "bg-cyan-50 text-cyan-700 ring-cyan-200",
  decision: "bg-violet-50 text-violet-700 ring-violet-200",
  knowledge: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  architecture: "bg-fuchsia-50 text-fuchsia-700 ring-fuchsia-200",
  risk: "bg-rose-50 text-rose-700 ring-rose-200",
  question: "bg-orange-50 text-orange-700 ring-orange-200",
  goal: "bg-indigo-50 text-indigo-700 ring-indigo-200",
};

export function TypeBadge({ type }: { type: EntityType }) {
  return <span className={cn("inline-flex rounded-md px-2 py-1 text-[9px] font-bold uppercase tracking-[.12em] ring-1 ring-inset", typeStyle[type])}>{type}</span>;
}

export function TruthBadge({ status }: { status: TruthStatus }) {
  const style = status === "approved" ? "bg-emerald-50 text-emerald-700" : status === "suggested" ? "bg-violet-50 text-violet-700" : status === "superseded" ? "bg-stone-100 text-stone-500 line-through" : "bg-stone-100 text-stone-600";
  return <span className={cn("inline-flex items-center gap-1 rounded-full px-2 py-1 text-[10px] font-semibold capitalize", style)}><span className={cn("size-1.5 rounded-full", status === "approved" ? "bg-emerald-500" : status === "suggested" ? "bg-violet-500" : "bg-stone-400")} />{status}</span>;
}

export function PriorityDot({ priority }: { priority?: Priority }) {
  if (!priority) return null;
  return <span className="inline-flex items-center gap-1.5 text-[11px] text-stone-500"><span className={cn("size-1.5 rounded-full", priority === "Critical" ? "bg-rose-500" : priority === "High" ? "bg-orange-400" : priority === "Medium" ? "bg-amber-400" : "bg-stone-300")} />{priority}</span>;
}

export function PageHeader({ eyebrow, title, description, actions }: { eyebrow?: string; title: string; description: string; actions?: ReactNode }) {
  return <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
    <div>{eyebrow && <div className="eyebrow mb-2">{eyebrow}</div>}<h1 className="text-2xl font-semibold tracking-tight text-stone-950 sm:text-[28px]">{title}</h1><p className="mt-1.5 max-w-2xl text-sm leading-6 text-stone-500">{description}</p></div>
    {actions && <div className="flex shrink-0 items-center gap-2">{actions}</div>}
  </div>;
}

export function EmptyState({ icon, title, text }: { icon: ReactNode; title: string; text: string }) {
  return <div className="grid min-h-52 place-items-center p-8 text-center"><div><div className="mx-auto mb-3 grid size-11 place-items-center rounded-xl bg-stone-100 text-stone-400">{icon}</div><h3 className="text-sm font-semibold">{title}</h3><p className="mx-auto mt-1 max-w-xs text-xs leading-5 text-stone-500">{text}</p></div></div>;
}
