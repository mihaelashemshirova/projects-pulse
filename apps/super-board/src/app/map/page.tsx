"use client";

import { Brain, CheckCircle2, ChevronRight, Circle, FolderTree, Link2, Network, Sparkles } from "lucide-react";
import { useMemo, useState } from "react";
import { useProject } from "@/components/project-provider";
import { PageHeader, TruthBadge, TypeBadge } from "@/components/ui";
import type { ProjectEntity } from "@/lib/domain";
import { cn } from "@/lib/utils";

export default function MapPage() {
  const { project } = useProject();
  const [selected, setSelected] = useState<ProjectEntity | null>(null);
  const areas = useMemo(() => [...new Set(project.entities.map((item) => item.area))].filter((area) => !["Product", "Architecture", "Design", "Settings", "Content"].includes(area)), [project.entities]);

  return <div className="page-enter mx-auto max-w-[1450px] px-4 py-7 sm:px-7 sm:py-9">
    <PageHeader eyebrow="Product structure" title="Product map" description="Explore the product as a connected system. Every node keeps its ideas, decisions, tasks and context together." actions={<div className="flex items-center gap-2 rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs text-stone-500"><Network className="size-4 text-violet-500" />{areas.length} product areas</div>} />
    <div className="grid gap-5 xl:grid-cols-[1fr_360px]">
      <section className="surface min-h-[680px] overflow-hidden p-5 sm:p-8">
        <div className="mb-8 flex items-center"><div className="flex items-center gap-3 rounded-2xl border border-violet-200 bg-violet-50 px-4 py-3 shadow-sm"><div className="grid size-9 place-items-center rounded-xl bg-violet-600 text-white"><Brain className="size-4" /></div><div><div className="text-sm font-semibold">{project.name}</div><div className="text-[10px] text-violet-600">Shared Project Brain</div></div></div><div className="h-px flex-1 bg-gradient-to-r from-violet-200 to-transparent" /></div>
        <div className="grid gap-4 md:grid-cols-2 2xl:grid-cols-3">{areas.map((area, index) => { const nodes = project.entities.filter((item) => item.area === area && ["idea", "feature", "task"].includes(item.type)); const done = nodes.filter((item) => item.workStatus === "Done").length; return <div key={area} className="relative rounded-2xl border border-stone-200 bg-stone-50/70 p-3.5 before:absolute before:-left-8 before:top-8 before:h-px before:w-8 before:bg-stone-200">
          <header className="mb-3 flex items-center gap-3 rounded-xl border border-stone-200 bg-white p-3"><div className={cn("grid size-8 place-items-center rounded-lg text-white", ["bg-violet-500", "bg-emerald-500", "bg-blue-500", "bg-amber-500", "bg-rose-500", "bg-cyan-500"][index % 6])}><FolderTree className="size-4" /></div><div className="min-w-0 flex-1"><h2 className="truncate text-xs font-semibold">{area}</h2><p className="text-[9px] text-stone-400">{nodes.length} nodes · {done} complete</p></div><ChevronRight className="size-4 text-stone-300" /></header>
          <div className="space-y-2">{nodes.length ? nodes.map((item) => <button key={item.id} onClick={() => setSelected(item)} className={cn("flex w-full items-center gap-2 rounded-xl border bg-white px-3 py-2.5 text-left transition hover:border-violet-200 hover:shadow-sm", selected?.id === item.id ? "border-violet-300 ring-2 ring-violet-100" : "border-stone-200")}><span className={cn("grid size-5 place-items-center rounded-full", item.workStatus === "Done" ? "bg-emerald-50 text-emerald-600" : "bg-stone-100 text-stone-400")}>{item.workStatus === "Done" ? <CheckCircle2 className="size-3" /> : <Circle className="size-3" />}</span><span className="min-w-0 flex-1 truncate text-[11px] font-medium">{item.title}</span><span className="text-[9px] text-stone-400">{item.workStatus}</span></button>) : <div className="rounded-xl border border-dashed border-stone-200 p-5 text-center text-[10px] text-stone-400">No active nodes</div>}</div>
        </div>; })}</div>
      </section>
      <aside className="surface h-fit min-h-[480px] overflow-hidden xl:sticky xl:top-24">
        {selected ? <><div className="border-b border-stone-100 p-5"><div className="mb-3 flex items-center gap-2"><TypeBadge type={selected.type} /><TruthBadge status={selected.truthStatus} /></div><h2 className="text-lg font-semibold">{selected.title}</h2><p className="mt-2 text-xs leading-5 text-stone-500">{selected.summary}</p></div><div className="space-y-5 p-5"><div><div className="eyebrow mb-2">Status</div><div className="flex items-center justify-between rounded-xl bg-stone-50 px-3 py-2.5 text-xs"><span>{selected.workStatus ?? "Knowledge"}</span><span className="size-2 rounded-full bg-violet-500" /></div></div><div><div className="eyebrow mb-2">Connected context</div>{["Decisions", "Tasks", "Discussions", "Agent runs", "Files"].map((label, i) => <div key={label} className="flex items-center gap-2 border-b border-stone-100 py-2.5 text-xs text-stone-500"><Link2 className="size-3.5 text-stone-300" /><span className="flex-1">{label}</span><span className="text-[10px] font-medium text-stone-400">{i === 0 ? 2 : i === 1 ? 3 : i === 2 ? 1 : 0}</span></div>)}</div><button className="flex w-full items-center justify-center gap-2 rounded-xl bg-violet-600 py-2.5 text-xs font-semibold text-white"><Sparkles className="size-4" />Open focused workspace</button></div></> : <div className="grid min-h-[480px] place-items-center p-8 text-center"><div><div className="mx-auto grid size-12 place-items-center rounded-2xl bg-violet-50 text-violet-500"><Network className="size-5" /></div><h3 className="mt-4 text-sm font-semibold">Select a node</h3><p className="mt-1 text-xs leading-5 text-stone-400">Its linked knowledge, work and activity will appear here.</p></div></div>}
      </aside>
    </div>
  </div>;
}
