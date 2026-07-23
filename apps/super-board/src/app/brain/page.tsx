"use client";

import {
  Archive,
  Brain,
  CalendarDays,
  Link2,
  List,
  Network,
  Search,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { useSearchParams } from "next/navigation";
import { Suspense, useMemo, useState } from "react";
import { BrainForceGraph } from "@/components/brain-force-graph";
import { useProject } from "@/components/project-provider";
import { EmptyState, PageHeader, TruthBadge, TypeBadge } from "@/components/ui";
import type { EntityType, ProjectEntity } from "@/lib/domain";
import { cn, relativeDate } from "@/lib/utils";

type View = "universe" | "list";

const filterTypes: { label: string; value: EntityType | "all" }[] = [
  { label: "Everything", value: "all" },
  { label: "Decisions", value: "decision" },
  { label: "Ideas", value: "idea" },
  { label: "Risks", value: "risk" },
  { label: "Questions", value: "question" },
];

function BrainContent() {
  const params = useSearchParams();
  const { project } = useProject();
  const [view, setView] = useState<View>("universe");
  const [query, setQuery] = useState("");
  const [type, setType] = useState<EntityType | "all">((params.get("type") as EntityType) || "all");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const knowledge = useMemo(() => project.entities
    .filter((item) => ["idea", "decision", "architecture", "risk", "question", "knowledge", "goal"].includes(item.type))
    .filter((item) => type === "all" || item.type === type)
    .filter((item) => `${item.title} ${item.summary} ${item.tags?.join(" ")}`.toLowerCase().includes(query.toLowerCase())), [project.entities, query, type]);
  const selected = project.entities.find((item) => item.id === selectedId) ?? null;
  const approved = project.entities.filter((item) => item.truthStatus === "approved").length;

  return <div className="page-enter mx-auto max-w-[1500px] px-4 py-7 sm:px-7 sm:py-9">
    <PageHeader
      eyebrow="Shared project memory"
      title="Brain"
      description="Every idea, decision and open question—connected in one living picture."
      actions={<div className="flex rounded-xl border border-stone-200 bg-white p-1 shadow-sm">
        <button onClick={() => setView("universe")} className={cn("flex items-center gap-1.5 rounded-lg px-3 py-2 text-[11px] font-semibold", view === "universe" ? "bg-stone-900 text-white" : "text-stone-500")}><Network className="size-3.5" />Universe</button>
        <button onClick={() => setView("list")} className={cn("flex items-center gap-1.5 rounded-lg px-3 py-2 text-[11px] font-semibold", view === "list" ? "bg-stone-900 text-white" : "text-stone-500")}><List className="size-3.5" />List</button>
      </div>}
    />

    <div className="mb-5 flex flex-col gap-3 rounded-2xl border border-stone-200 bg-white p-3 sm:flex-row sm:items-center">
      <div className="flex min-w-56 flex-1 items-center gap-2 px-1"><Search className="size-4 text-stone-400" /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search the Brain..." className="w-full bg-transparent text-xs outline-none" /></div>
      <div className="hidden h-5 w-px bg-stone-200 lg:block" />
      <div className="flex gap-1 overflow-x-auto">{filterTypes.map((item) => <button key={item.value} onClick={() => setType(item.value)} className={cn("whitespace-nowrap rounded-lg px-3 py-2 text-[10px] font-semibold", type === item.value ? "bg-violet-50 text-violet-700" : "text-stone-400 hover:bg-stone-50")}>{item.label}</button>)}</div>
      <div className="ml-auto hidden items-center gap-2 rounded-lg bg-emerald-50 px-2.5 py-2 text-[10px] font-semibold text-emerald-700 sm:flex"><ShieldCheck className="size-3.5" />{approved} approved</div>
    </div>

    {view === "universe" ? <div className="grid gap-5 xl:grid-cols-[1fr_350px]">
      <BrainForceGraph items={knowledge} project={project} selectedId={selectedId} onSelect={(item) => setSelectedId(item?.id ?? null)} />
      <DetailPanel item={selected} projectName={project.name} total={knowledge.length} approved={approved} />
    </div> : <ListView items={knowledge} onSelect={(item) => { setSelectedId(item.id); setView("universe"); }} />}
  </div>;
}

function DetailPanel({ item, projectName, total, approved }: { item: ProjectEntity | null; projectName: string; total: number; approved: number }) {
  if (!item) return <aside className="surface h-fit overflow-hidden xl:sticky xl:top-24">
    <div className="relative overflow-hidden border-b border-stone-100 bg-gradient-to-br from-cyan-50 via-blue-50 to-white p-6">
      <div className="absolute -right-8 -top-8 size-28 rounded-full bg-cyan-200/50 blur-3xl" />
      <div className="relative"><div className="grid size-11 place-items-center rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-700 text-white shadow-lg shadow-blue-500/20"><Brain className="size-5" /></div><h2 className="mt-4 text-lg font-semibold">{projectName}</h2><p className="mt-1 text-xs leading-5 text-stone-500">One shared memory for you, Codex, Claude and every future teammate.</p></div>
    </div>
    <div className="grid grid-cols-2 gap-px bg-stone-100"><div className="bg-white p-5"><div className="text-2xl font-semibold">{total}</div><div className="mt-1 text-[10px] uppercase tracking-wider text-stone-400">Visible memories</div></div><div className="bg-white p-5"><div className="text-2xl font-semibold text-cyan-600">{approved}</div><div className="mt-1 text-[10px] uppercase tracking-wider text-stone-400">Approved truth</div></div></div>
    <div className="p-5"><div className="flex items-center gap-2 rounded-xl bg-blue-50 p-3 text-[10px] leading-4 text-blue-700"><Sparkles className="size-4 shrink-0" />Select an object and the camera will fly to its connected context.</div></div>
  </aside>;
  return <aside className="surface h-fit overflow-hidden xl:sticky xl:top-24">
    <div className="border-b border-stone-100 p-5"><div className="mb-3 flex items-center gap-2"><TypeBadge type={item.type} /><TruthBadge status={item.truthStatus} /></div><h2 className="text-lg font-semibold">{item.title}</h2><p className="mt-2 text-xs leading-5 text-stone-500">{item.summary}</p></div>
    <div className="space-y-5 p-5"><div><div className="eyebrow mb-2">Belongs to</div><div className="rounded-xl bg-stone-50 px-3 py-2.5 text-xs font-medium">{item.area}</div></div><div><div className="eyebrow mb-2">Connected context</div>{["Decisions", "Tasks", "Architecture", "Agent runs", "Files"].map((label, index) => <div key={label} className="flex items-center gap-2 border-b border-stone-100 py-2.5 text-xs text-stone-500"><Link2 className="size-3.5 text-stone-300" /><span className="flex-1">{label}</span><span className="text-[10px] font-medium text-stone-400">{index < 3 ? item.dependencies?.length ?? (index === 0 ? 1 : 0) : 0}</span></div>)}</div><div className="rounded-xl bg-emerald-50 p-3 text-[10px] leading-4 text-emerald-700"><ShieldCheck className="mb-1 size-4" />{item.truthStatus === "approved" ? "Agents may rely on this as approved project truth." : "Agents see this as unapproved context until you review it."}</div></div>
  </aside>;
}

function ListView({ items, onSelect }: { items: ProjectEntity[]; onSelect: (item: ProjectEntity) => void }) {
  return <div className="space-y-2.5">{items.map((item) => <button key={item.id} onClick={() => onSelect(item)} className="surface flex w-full flex-col gap-3 p-5 text-left transition hover:border-violet-200 hover:shadow-md sm:flex-row sm:items-start"><div className="min-w-0 flex-1"><div className="mb-3 flex flex-wrap items-center gap-2"><TypeBadge type={item.type} /><TruthBadge status={item.truthStatus} /><span className="text-[10px] font-medium text-stone-400">{item.area}</span></div><h2 className="text-sm font-semibold">{item.title}</h2><p className="mt-1.5 max-w-3xl text-xs leading-5 text-stone-500">{item.summary}</p></div><div className="flex shrink-0 items-center gap-2 text-[10px] text-stone-400"><CalendarDays className="size-3" />{relativeDate(item.updatedAt)}</div></button>)}{items.length === 0 && <div className="surface"><EmptyState icon={<Archive className="size-5" />} title="No memories found" text="Try a broader search or another filter." /></div>}</div>;
}

export default function BrainPage() {
  return <Suspense><BrainContent /></Suspense>;
}
