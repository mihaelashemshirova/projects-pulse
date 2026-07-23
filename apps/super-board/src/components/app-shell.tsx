"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Archive,
  Brain,
  Check,
  ChevronDown,
  CircleHelp,
  Command,
  FolderKanban,
  GitBranch,
  Inbox,
  Menu,
  Plus,
  Search,
  Settings2,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { useState, type ReactNode } from "react";
import type { EntityType } from "@/lib/domain";
import { cn } from "@/lib/utils";
import { TypeBadge } from "./ui";
import { useProject } from "./project-provider";

const navigation = [
  { href: "/brain", label: "Brain", note: "What we know", icon: Brain },
  { href: "/board", label: "Board", note: "What we do", icon: FolderKanban },
  { href: "/architecture", label: "Architecture", note: "How it works", icon: GitBranch },
];

const captureTypes: { value: EntityType; label: string }[] = [
  { value: "idea", label: "Idea" },
  { value: "decision", label: "Decision" },
  { value: "task", label: "Task" },
  { value: "question", label: "Question" },
];

export function AppShell({ children }: { children: ReactNode }) {
  const path = usePathname();
  const { project, addCapture, reviewProposal } = useProject();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [captureOpen, setCaptureOpen] = useState(false);
  const [reviewOpen, setReviewOpen] = useState(false);
  const [type, setType] = useState<EntityType>("idea");
  const [title, setTitle] = useState("");
  const [summary, setSummary] = useState("");
  const [area, setArea] = useState("Product");
  const pending = project.proposals.filter((item) => item.status === "pending");
  const projectInitials = project.name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase())
    .join("");

  function saveCapture() {
    if (!title.trim()) return;
    addCapture({ type, title, summary, area });
    setTitle("");
    setSummary("");
    setArea("Product");
    setType("idea");
    setCaptureOpen(false);
  }

  const sidebar = <>
    <Link href="/brain" className="flex h-20 items-center gap-3 px-5" onClick={() => setMobileOpen(false)}>
      <div className="grid size-9 place-items-center rounded-xl bg-violet-600 text-white shadow-lg shadow-violet-600/20"><Command className="size-5" /></div>
      <div><div className="text-sm font-semibold tracking-tight">Super Board</div><div className="text-[11px] text-stone-400">Shared project memory</div></div>
      <button className="ml-auto text-stone-400 lg:hidden" onClick={(event) => { event.preventDefault(); setMobileOpen(false); }} aria-label="Close navigation"><X className="size-5" /></button>
    </Link>
    <div className="px-3">
      <button className="flex w-full items-center gap-3 rounded-xl border border-stone-200 bg-white px-3 py-2.5 text-left shadow-sm">
        <div className="grid size-8 place-items-center rounded-lg bg-violet-100 text-xs font-bold text-violet-700">{projectInitials}</div>
        <div className="min-w-0 flex-1"><div className="truncate text-sm font-medium">{project.name}</div><div className="text-[11px] text-stone-400">Product workspace</div></div>
        <ChevronDown className="size-4 text-stone-400" />
      </button>
    </div>
    <nav className="mt-7 flex-1 space-y-2 px-3">
      <p className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-stone-400">Three connected views</p>
      {navigation.map((item) => {
        const active = path.startsWith(item.href);
        const Icon = item.icon;
        return <Link key={item.href} href={item.href} onClick={() => setMobileOpen(false)} className={cn("group flex items-center gap-3 rounded-xl px-3 py-3 transition", active ? "bg-violet-50 text-violet-700" : "text-stone-600 hover:bg-stone-100 hover:text-stone-900")}>
          <Icon className={cn("size-[18px]", active ? "text-violet-600" : "text-stone-400 group-hover:text-stone-600")} />
          <span className="min-w-0 flex-1"><span className="block text-sm font-medium">{item.label}</span><span className={cn("block text-[10px]", active ? "text-violet-500" : "text-stone-400")}>{item.note}</span></span>
        </Link>;
      })}
    </nav>
    <div className="m-3 rounded-2xl border border-violet-100 bg-gradient-to-br from-violet-50 to-white p-3.5">
      <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-violet-800"><Sparkles className="size-4" />Shared context</div>
      <p className="text-[11px] leading-4 text-stone-500">Codex and Claude receive the same approved project truth.</p>
    </div>
    <div className="flex items-center gap-1 border-t border-stone-200 p-3">
      <button className="rounded-lg p-2 text-stone-400 hover:bg-white hover:text-stone-700"><Settings2 className="size-4" /></button>
      <button className="rounded-lg p-2 text-stone-400 hover:bg-white hover:text-stone-700"><CircleHelp className="size-4" /></button>
      <div className="ml-auto grid size-8 place-items-center rounded-full bg-stone-900 text-[11px] font-semibold text-white">SB</div>
    </div>
  </>;

  return <div className="min-h-screen bg-[#f8f8f7] text-stone-900">
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-stone-200 bg-[#f5f5f3] lg:flex">{sidebar}</aside>
    {mobileOpen && <div className="fixed inset-0 z-40 bg-stone-950/20 backdrop-blur-sm lg:hidden" onClick={() => setMobileOpen(false)}><aside className="flex h-full w-72 flex-col bg-[#f5f5f3]" onClick={(event) => event.stopPropagation()}>{sidebar}</aside></div>}
    <div className="lg:pl-64">
      <header className="sticky top-0 z-20 flex h-16 items-center border-b border-stone-200/80 bg-[#f8f8f7]/90 px-4 backdrop-blur-xl sm:px-7">
        <button className="mr-3 rounded-lg p-2 text-stone-500 lg:hidden" onClick={() => setMobileOpen(true)}><Menu className="size-5" /></button>
        <Link href="/brain" className="flex max-w-sm flex-1 items-center gap-2 rounded-xl border border-stone-200 bg-white px-3 py-2 text-sm text-stone-400 shadow-sm"><Search className="size-4" /><span>Search project memory...</span></Link>
        <div className="ml-auto flex items-center gap-2 pl-3">
          <button onClick={() => setReviewOpen(true)} className="relative flex items-center gap-2 rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs font-medium text-stone-700 shadow-sm hover:bg-stone-50"><Inbox className="size-4" /><span className="hidden sm:inline">Review changes</span>{pending.length > 0 && <span className="rounded-full bg-violet-600 px-1.5 py-0.5 text-[9px] font-semibold text-white">{pending.length}</span>}</button>
          <button onClick={() => setCaptureOpen(true)} className="flex items-center gap-2 rounded-xl bg-violet-600 px-3.5 py-2 text-xs font-semibold text-white shadow-lg shadow-violet-600/15 hover:bg-violet-700"><Plus className="size-4" />Capture</button>
        </div>
      </header>
      <main>{children}</main>
    </div>

    {captureOpen && <div className="fixed inset-0 z-50 grid place-items-center bg-stone-950/25 p-4 backdrop-blur-sm" onClick={() => setCaptureOpen(false)}>
      <div className="w-full max-w-xl rounded-3xl border border-stone-200 bg-white p-6 shadow-2xl" onClick={(event) => event.stopPropagation()}>
        <div className="flex items-start justify-between"><div><div className="eyebrow mb-2">Add to project memory</div><h2 className="text-xl font-semibold">Capture it once.</h2><p className="mt-1 text-xs text-stone-500">It will appear in the right connected view.</p></div><button onClick={() => setCaptureOpen(false)} className="rounded-lg p-2 text-stone-400 hover:bg-stone-100"><X className="size-4" /></button></div>
        <div className="mt-6 flex flex-wrap gap-2">{captureTypes.map((item) => <button key={item.value} onClick={() => setType(item.value)} className={cn("rounded-full px-3 py-2 text-xs font-medium", type === item.value ? "bg-stone-900 text-white" : "border border-stone-200 text-stone-500")}>{item.label}</button>)}</div>
        <div className="mt-5 grid gap-3 sm:grid-cols-[1fr_150px]"><input autoFocus value={title} onChange={(event) => setTitle(event.target.value)} placeholder="Short title" className="rounded-xl border border-stone-200 bg-stone-50 px-4 py-3 text-sm outline-none focus:border-violet-300" /><input value={area} onChange={(event) => setArea(event.target.value)} placeholder="Area" className="rounded-xl border border-stone-200 bg-stone-50 px-4 py-3 text-sm outline-none focus:border-violet-300" /></div>
        <textarea value={summary} onChange={(event) => setSummary(event.target.value)} placeholder="What should the project remember?" className="mt-3 min-h-32 w-full resize-none rounded-2xl border border-stone-200 bg-stone-50 p-4 text-sm leading-6 outline-none focus:border-violet-300" />
        <div className="mt-4 flex justify-end"><button onClick={saveCapture} disabled={!title.trim()} className="flex items-center gap-2 rounded-xl bg-violet-600 px-4 py-2.5 text-xs font-semibold text-white disabled:opacity-40"><Check className="size-4" />Save to Brain</button></div>
      </div>
    </div>}

    {reviewOpen && <div className="fixed inset-0 z-50 bg-stone-950/20 backdrop-blur-sm" onClick={() => setReviewOpen(false)}>
      <aside className="ml-auto flex h-full w-full max-w-md flex-col bg-white shadow-2xl" onClick={(event) => event.stopPropagation()}>
        <header className="border-b border-stone-100 p-5"><div className="flex items-center justify-between"><div><div className="eyebrow mb-1">Human-approved truth</div><h2 className="text-lg font-semibold">Review changes</h2></div><button onClick={() => setReviewOpen(false)} className="rounded-lg p-2 text-stone-400 hover:bg-stone-100"><X className="size-4" /></button></div><div className="mt-3 flex items-center gap-2 rounded-xl bg-emerald-50 px-3 py-2 text-[11px] text-emerald-700"><ShieldCheck className="size-4" />AI proposes. You decide what becomes truth.</div></header>
        <div className="flex-1 space-y-3 overflow-y-auto p-4">{pending.map((item) => <article key={item.id} className="rounded-2xl border border-stone-200 p-4"><div className="flex items-center gap-2"><TypeBadge type={item.type} /><span className="text-[10px] font-semibold uppercase tracking-wider text-stone-400">{item.area}</span></div><h3 className="mt-3 text-sm font-semibold">{item.title}</h3><p className="mt-1.5 text-xs leading-5 text-stone-500">{item.summary}</p><p className="mt-3 text-[10px] text-stone-400">Proposed by {item.source}</p><div className="mt-4 flex gap-2 border-t border-stone-100 pt-3"><button onClick={() => reviewProposal(item.id, "deferred")} className="rounded-lg p-2 text-stone-400 hover:bg-stone-100" title="Later"><Archive className="size-4" /></button><button onClick={() => reviewProposal(item.id, "rejected")} className="ml-auto rounded-lg border border-rose-100 px-3 py-2 text-[10px] font-semibold text-rose-600">Reject</button><button onClick={() => reviewProposal(item.id, "approved")} className="flex items-center gap-1.5 rounded-lg bg-violet-600 px-3 py-2 text-[10px] font-semibold text-white"><Check className="size-3" />Approve</button></div></article>)}{pending.length === 0 && <div className="grid h-64 place-items-center text-center"><div><div className="mx-auto grid size-11 place-items-center rounded-xl bg-emerald-50 text-emerald-600"><Check className="size-5" /></div><h3 className="mt-3 text-sm font-semibold">Everything reviewed</h3><p className="mt-1 text-xs text-stone-400">No proposed changes are waiting.</p></div></div>}</div>
      </aside>
    </div>}
  </div>;
}
