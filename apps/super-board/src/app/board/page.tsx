"use client";

import Link from "next/link";
import { Bot, Check, ChevronDown, Filter, GripVertical, Lightbulb, Link2, Plus, Search, Sparkles, X } from "lucide-react";
import { useMemo, useState, type DragEvent } from "react";
import { useProject } from "@/components/project-provider";
import { PageHeader, PriorityDot, TypeBadge } from "@/components/ui";
import type { ProjectEntity, WorkStatus } from "@/lib/domain";
import { cn } from "@/lib/utils";

const columns: { status: WorkStatus; dot: string }[] = [
  { status: "Ideas", dot: "bg-amber-400" }, { status: "Planned", dot: "bg-blue-400" }, { status: "Ready", dot: "bg-indigo-400" },
  { status: "In Progress", dot: "bg-violet-500" }, { status: "Review", dot: "bg-fuchsia-400" }, { status: "Blocked", dot: "bg-rose-400" },
  { status: "Done", dot: "bg-emerald-500" }, { status: "Future", dot: "bg-stone-300" },
];

function BoardCard({ item, onConvert }: { item: ProjectEntity; onConvert: (id: string) => void }) {
  return <article draggable onDragStart={(event) => event.dataTransfer.setData("text/plain", item.id)} className="group cursor-grab rounded-xl border border-stone-200 bg-white p-3.5 shadow-sm transition hover:-translate-y-0.5 hover:border-stone-300 hover:shadow-md active:cursor-grabbing">
    <div className="mb-3 flex items-center justify-between"><TypeBadge type={item.type} /><GripVertical className="size-4 text-stone-200 group-hover:text-stone-400" /></div>
    <Link href={item.type === "task" ? `/tasks/${item.id}` : "/brain"}><h3 className="text-[13px] font-semibold leading-5 text-stone-800">{item.title}</h3><p className="mt-1.5 line-clamp-2 text-[11px] leading-[17px] text-stone-500">{item.summary}</p></Link>
    <div className="mt-4 flex items-center gap-2 border-t border-stone-100 pt-3"><span className="truncate text-[10px] font-semibold uppercase tracking-wider text-stone-400">{item.area}</span><span className="ml-auto"><PriorityDot priority={item.priority} /></span></div>
    {(item.agent || (item.dependencies?.length ?? 0) > 0) && <div className="mt-2 flex items-center gap-2 text-[10px] text-stone-400">{item.agent && <span className="flex items-center gap-1"><Bot className="size-3" />{item.agent}</span>}{(item.dependencies?.length ?? 0) > 0 && <span className="flex items-center gap-1"><Link2 className="size-3" />{item.dependencies?.length}</span>}<span className={cn("ml-auto size-1.5 rounded-full", item.truthStatus === "approved" ? "bg-emerald-400" : "bg-violet-400")} /></div>}
    {item.type === "idea" && item.workStatus === "Ideas" && <button onClick={() => onConvert(item.id)} className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-lg bg-violet-50 py-2 text-[10px] font-semibold text-violet-700 opacity-0 transition group-hover:opacity-100"><Sparkles className="size-3" />Convert to feature</button>}
  </article>;
}

export default function BoardPage() {
  const { project, moveEntity, convertIdea, addIdea } = useProject();
  const [query, setQuery] = useState("");
  const [area, setArea] = useState("All areas");
  const [modal, setModal] = useState(false);
  const [idea, setIdea] = useState("");
  const areas = [...new Set(project.entities.map((item) => item.area))].sort();
  const entities = useMemo(() => project.entities.filter((item) => item.workStatus && (area === "All areas" || item.area === area) && `${item.title} ${item.summary}`.toLowerCase().includes(query.toLowerCase())), [project.entities, area, query]);

  function drop(event: DragEvent, status: WorkStatus) { event.preventDefault(); const id = event.dataTransfer.getData("text/plain"); if (id) moveEntity(id, status); }
  function saveIdea() { if (!idea.trim()) return; addIdea(idea); setIdea(""); setModal(false); }

  return <div className="page-enter min-h-[calc(100vh-4rem)] py-7">
    <div className="px-4 sm:px-7"><PageHeader eyebrow="Delivery" title="Visual board" description="See the whole product at a glance. Move work as it evolves; your Project Brain stays linked." actions={<button onClick={() => setModal(true)} className="flex items-center gap-2 rounded-xl bg-violet-600 px-4 py-2.5 text-xs font-semibold text-white shadow-lg shadow-violet-600/15 hover:bg-violet-700"><Plus className="size-4" />Capture idea</button>} />
      <div className="mb-5 flex flex-col gap-3 rounded-2xl border border-stone-200 bg-white p-3 sm:flex-row sm:items-center">
        <div className="flex flex-1 items-center gap-2 px-1"><Search className="size-4 text-stone-400" /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search board…" className="w-full bg-transparent text-xs outline-none placeholder:text-stone-400" /></div>
        <div className="hidden h-5 w-px bg-stone-200 sm:block" /><label className="flex items-center gap-2 text-xs text-stone-500"><Filter className="size-3.5" /><select value={area} onChange={(e) => setArea(e.target.value)} className="appearance-none bg-transparent pr-5 font-medium text-stone-700 outline-none"><option>All areas</option>{areas.map((item) => <option key={item}>{item}</option>)}</select><ChevronDown className="-ml-5 size-3" /></label>
        <div className="ml-auto flex items-center gap-2 text-[10px] text-stone-400"><span className="size-1.5 rounded-full bg-emerald-400" />Approved <span className="ml-2 size-1.5 rounded-full bg-violet-400" />Suggested</div>
      </div>
    </div>
    <div className="overflow-x-auto px-4 pb-10 sm:px-7"><div className="grid min-w-[2100px] grid-cols-8 gap-3">
      {columns.map((column) => { const items = entities.filter((item) => item.workStatus === column.status); return <section key={column.status} onDragOver={(e) => e.preventDefault()} onDrop={(e) => drop(e, column.status)} className="min-h-[620px] rounded-2xl bg-stone-100/70 p-2.5">
        <header className="mb-2 flex items-center gap-2 px-1.5 py-2"><span className={cn("size-2 rounded-full", column.dot)} /><h2 className="text-xs font-semibold">{column.status}</h2><span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-medium text-stone-400 shadow-sm">{items.length}</span><button className="ml-auto text-stone-300 hover:text-stone-600"><Plus className="size-4" /></button></header>
        <div className="space-y-2.5">{items.map((item) => <BoardCard key={item.id} item={item} onConvert={convertIdea} />)}{items.length === 0 && <div className="rounded-xl border border-dashed border-stone-200 p-5 text-center text-[10px] text-stone-400">Drop work here</div>}</div>
      </section>; })}
    </div></div>
    {modal && <div className="fixed inset-0 z-50 grid place-items-center bg-stone-950/25 p-4 backdrop-blur-sm" onClick={() => setModal(false)}><div className="w-full max-w-lg rounded-3xl border border-stone-200 bg-white p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}><div className="flex items-start justify-between"><div><div className="mb-2 flex items-center gap-2 text-xs font-semibold text-violet-700"><Lightbulb className="size-4" />New idea</div><h2 className="text-xl font-semibold">Capture it before it disappears.</h2></div><button onClick={() => setModal(false)} className="rounded-lg p-2 text-stone-400 hover:bg-stone-100"><X className="size-4" /></button></div><textarea autoFocus value={idea} onChange={(e) => setIdea(e.target.value)} placeholder="Describe your idea naturally…" className="mt-6 min-h-36 w-full resize-none rounded-2xl border border-stone-200 bg-stone-50 p-4 text-sm leading-6 outline-none focus:border-violet-300 focus:ring-4 focus:ring-violet-50" /><div className="mt-4 flex items-center justify-between"><p className="max-w-xs text-[11px] leading-4 text-stone-400">AI will suggest a title, area, priority and related work. You can review everything later.</p><button onClick={saveIdea} className="flex items-center gap-2 rounded-xl bg-violet-600 px-4 py-2.5 text-xs font-semibold text-white"><Check className="size-4" />Capture</button></div></div></div>}
  </div>;
}
