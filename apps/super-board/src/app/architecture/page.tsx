"use client";

import {
  AlertTriangle,
  Bot,
  CheckCircle2,
  ChevronRight,
  Database,
  FileCode2,
  GitBranch,
  Link2,
  LockKeyhole,
  Network,
  Server,
  Monitor,
} from "lucide-react";
import { useMemo, useState, type ComponentType } from "react";
import { useProject } from "@/components/project-provider";
import { PageHeader, TruthBadge, TypeBadge } from "@/components/ui";
import type { ProjectEntity } from "@/lib/domain";
import { cn } from "@/lib/utils";

type SystemNode = {
  id: string;
  name: string;
  technology: string;
  purpose: string;
  layer: "Experience" | "Services" | "Data & infrastructure";
  status: "Live" | "Building" | "Planned";
  icon: ComponentType<{ className?: string }>;
  tone: string;
  areas: string[];
};

const systems: SystemNode[] = [
  { id: "desktop", name: "Projects Pulse", technology: "Electron · React", purpose: "A calm desktop overview of local coding projects.", layer: "Experience", status: "Building", icon: Monitor, tone: "from-violet-500 to-indigo-600", areas: ["Desktop", "Product", "Design"] },
  { id: "board", name: "Super Board", technology: "Next.js · Three.js", purpose: "Turns approved project context into connected views.", layer: "Experience", status: "Building", icon: Network, tone: "from-cyan-500 to-blue-600", areas: ["Brain", "Memory", "Analytics"] },
  { id: "agents", name: "Agent bridge", technology: "Markdown · Skills", purpose: "Shares concise approved truth with coding assistants.", layer: "Services", status: "Planned", icon: Bot, tone: "from-fuchsia-500 to-violet-600", areas: ["Agents", "Memory"] },
  { id: "scanner", name: "Local scanner", technology: "Node.js · Git", purpose: "Finds repositories and activity without uploading source files.", layer: "Services", status: "Live", icon: Server, tone: "from-blue-500 to-cyan-600", areas: ["Desktop", "Integrations"] },
  { id: "memory", name: "Project memory", technology: "Markdown · JSON", purpose: "Stores portable decisions, ideas, risks, and project state.", layer: "Data & infrastructure", status: "Live", icon: Database, tone: "from-emerald-500 to-teal-600", areas: ["Memory", "Architecture"] },
  { id: "git", name: "Repository signals", technology: "Local Git metadata", purpose: "Provides branch, change, and activity summaries.", layer: "Data & infrastructure", status: "Planned", icon: GitBranch, tone: "from-amber-500 to-orange-600", areas: ["Integrations", "Delivery"] },
];

const layers = ["Experience", "Services", "Data & infrastructure"] as const;

export default function ArchitecturePage() {
  const { project } = useProject();
  const [selectedId, setSelectedId] = useState("memory");
  const selected = systems.find((item) => item.id === selectedId) ?? systems[0];
  const linked = useMemo(() => project.entities.filter((entity) => selected.areas.includes(entity.area) || entity.title.toLowerCase().includes(selected.name.toLowerCase())).slice(0, 7), [project.entities, selected]);
  const decisions = linked.filter((item) => item.type === "decision" || item.type === "architecture");
  const work = linked.filter((item) => item.workStatus);
  const risks = linked.filter((item) => item.type === "risk" || item.type === "question");

  return <div className="page-enter mx-auto max-w-[1500px] px-4 py-7 sm:px-7 sm:py-9">
    <PageHeader eyebrow="Living system map" title="Architecture" description="See how the product is built—and what every technical choice affects." actions={<div className="flex items-center gap-2 rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs text-stone-500"><Network className="size-4 text-violet-500" />{systems.length} connected systems</div>} />
    <div className="grid gap-5 xl:grid-cols-[1fr_370px]">
      <section className="architecture-space surface relative min-h-[720px] overflow-hidden p-5 sm:p-8">
        <div className="pointer-events-none absolute inset-0 opacity-60" style={{ backgroundImage: "radial-gradient(#c4b5fd 1px, transparent 1px)", backgroundSize: "24px 24px" }} />
        <div className="pointer-events-none absolute left-1/2 top-16 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-violet-100/50 blur-[100px]" />
        <div className="relative space-y-8">
          {layers.map((layer, layerIndex) => <div key={layer}>
            <div className="mb-3 flex items-center gap-3"><span className="rounded-full border border-stone-200 bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-[.14em] text-stone-500 shadow-sm">{layer}</span><div className="h-px flex-1 bg-gradient-to-r from-stone-200 to-transparent" /></div>
            <div className={cn("architecture-layer grid gap-4 rounded-3xl border border-white/80 bg-white/45 p-4 shadow-xl shadow-violet-950/[.04] backdrop-blur-sm", layerIndex === 0 ? "md:grid-cols-1" : "md:grid-cols-2 xl:grid-cols-3")}>
              {systems.filter((item) => item.layer === layer).map((system) => {
                const Icon = system.icon;
                const count = project.entities.filter((entity) => system.areas.includes(entity.area)).length;
                return <button key={system.id} onClick={() => setSelectedId(system.id)} className={cn("architecture-node relative overflow-hidden rounded-2xl border bg-white p-4 text-left shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-xl", selected.id === system.id ? "border-violet-300 ring-4 ring-violet-100" : "border-stone-200")}>
                  <div className="flex items-start gap-3"><div className={cn("grid size-11 shrink-0 place-items-center rounded-2xl bg-gradient-to-br text-white shadow-lg", system.tone)}><Icon className="size-5" /></div><div className="min-w-0 flex-1"><div className="flex items-center gap-2"><h2 className="truncate text-sm font-semibold">{system.name}</h2><span className={cn("ml-auto size-2 rounded-full", system.status === "Live" ? "bg-emerald-500" : system.status === "Building" ? "bg-violet-500" : "bg-stone-300")} /></div><p className="mt-0.5 text-[10px] font-medium text-stone-400">{system.technology}</p></div></div>
                  <p className="mt-4 text-[11px] leading-5 text-stone-500">{system.purpose}</p>
                  <div className="mt-4 flex items-center gap-2 border-t border-stone-100 pt-3 text-[10px] text-stone-400"><Link2 className="size-3" />{count} linked items<span className="ml-auto font-semibold text-stone-500">{system.status}</span><ChevronRight className="size-3" /></div>
                </button>;
              })}
            </div>
            {layerIndex < layers.length - 1 && <div className="mx-auto flex h-8 w-px items-center justify-center bg-violet-200"><ChevronRight className="size-4 rotate-90 rounded-full bg-violet-100 p-0.5 text-violet-500" /></div>}
          </div>)}
        </div>
      </section>

      <aside className="surface h-fit overflow-hidden xl:sticky xl:top-24">
        <div className="border-b border-stone-100 p-5"><div className="mb-4 flex items-center gap-3"><div className={cn("grid size-11 place-items-center rounded-2xl bg-gradient-to-br text-white shadow-lg", selected.tone)}><selected.icon className="size-5" /></div><div><h2 className="text-base font-semibold">{selected.name}</h2><p className="text-[10px] font-medium text-stone-400">{selected.technology}</p></div></div><p className="text-xs leading-5 text-stone-500">{selected.purpose}</p><div className="mt-4 flex gap-2"><span className="rounded-full bg-stone-100 px-2.5 py-1 text-[10px] font-semibold text-stone-600">{selected.status}</span><span className="rounded-full bg-violet-50 px-2.5 py-1 text-[10px] font-semibold text-violet-700">{selected.layer}</span></div></div>
        <div className="space-y-5 p-5">
          <ContextGroup icon={GitBranch} label="Decisions" items={decisions} empty="No linked decisions" />
          <ContextGroup icon={CheckCircle2} label="Work" items={work} empty="No linked work" />
          <ContextGroup icon={AlertTriangle} label="Risks & questions" items={risks} empty="No known risks" />
          <div><div className="eyebrow mb-2 flex items-center gap-2"><FileCode2 className="size-3" />Files & ownership</div><div className="rounded-xl border border-dashed border-stone-200 p-3 text-[10px] leading-4 text-stone-400">Repository sync will connect real files and owners here.</div></div>
          <div className="flex items-center gap-2 rounded-xl bg-emerald-50 p-3 text-[10px] leading-4 text-emerald-700"><LockKeyhole className="size-4 shrink-0" />Agents receive only approved context linked to this system.</div>
        </div>
      </aside>
    </div>
  </div>;
}

function ContextGroup({ icon: Icon, label, items, empty }: { icon: ComponentType<{ className?: string }>; label: string; items: ProjectEntity[]; empty: string }) {
  return <div><div className="eyebrow mb-2 flex items-center gap-2"><Icon className="size-3" />{label}<span className="ml-auto rounded-full bg-stone-100 px-1.5 py-0.5 text-[9px] text-stone-500">{items.length}</span></div><div className="space-y-1.5">{items.slice(0, 3).map((item) => <div key={item.id} className="rounded-xl bg-stone-50 p-3"><div className="flex items-center gap-2"><TypeBadge type={item.type} /><TruthBadge status={item.truthStatus} /></div><p className="mt-2 text-[11px] font-medium leading-4 text-stone-700">{item.title}</p></div>)}{items.length === 0 && <p className="rounded-xl border border-dashed border-stone-200 p-3 text-[10px] text-stone-400">{empty}</p>}</div></div>;
}
