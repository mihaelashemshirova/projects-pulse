"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight, Bot, CheckCircle2, CircleAlert, Clock3, FolderKanban, Inbox, Lightbulb, MessageSquareText, Sparkles } from "lucide-react";
import { useState } from "react";
import { useProject } from "@/components/project-provider";
import { PageHeader, PriorityDot, TruthBadge, TypeBadge } from "@/components/ui";
import { relativeDate } from "@/lib/utils";

export default function DashboardPage() {
  const { project, addIdea } = useProject();
  const [idea, setIdea] = useState("");
  const [captured, setCaptured] = useState(false);
  const work = project.entities.filter((item) => item.workStatus);
  const done = work.filter((item) => item.workStatus === "Done").length;
  const active = work.filter((item) => ["Ready", "In Progress", "Review"].includes(item.workStatus ?? ""));
  const blocked = work.filter((item) => item.workStatus === "Blocked");
  const pending = project.proposals.filter((item) => item.status === "pending");
  const ideas = project.entities.filter((item) => item.type === "idea").slice(0, 4);
  const decisions = project.entities.filter((item) => item.type === "decision").slice(-4).reverse();
  const progress = Math.round((done / Math.max(work.length, 1)) * 100);

  function capture() {
    if (!idea.trim()) return;
    addIdea(idea); setIdea(""); setCaptured(true); setTimeout(() => setCaptured(false), 2200);
  }

  return <div className="page-enter mx-auto max-w-[1480px] px-4 py-7 sm:px-7 sm:py-9">
    <PageHeader eyebrow="Project dashboard" title="Welcome back" description={`${project.name} is moving toward ${project.milestone}. Here is what needs your attention.`} actions={<Link href="/discussions" className="inline-flex items-center gap-2 rounded-xl bg-stone-900 px-4 py-2.5 text-xs font-semibold text-white shadow-lg shadow-stone-900/10 hover:bg-stone-800"><MessageSquareText className="size-4" />Start a discussion</Link>} />

    <section className="surface relative mb-6 overflow-hidden p-5 sm:p-6">
      <div className="absolute -right-12 -top-20 size-48 rounded-full bg-violet-100/60 blur-3xl" />
      <div className="relative flex flex-col gap-5 lg:flex-row lg:items-center">
        <div className="flex-1"><div className="mb-2 flex items-center gap-2 text-xs font-semibold text-violet-700"><Sparkles className="size-4" />Quick idea capture</div><h2 className="text-lg font-semibold tracking-tight">What are you thinking about?</h2><p className="mt-1 text-xs leading-5 text-stone-500">Write naturally. Super Board will propose the structure—you stay in control.</p></div>
        <div className="flex w-full max-w-2xl gap-2 rounded-2xl border border-stone-200 bg-stone-50 p-2 focus-within:border-violet-300 focus-within:ring-4 focus-within:ring-violet-50">
          <input value={idea} onChange={(e) => setIdea(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") capture(); }} placeholder="Later, I want users to…" className="min-w-0 flex-1 bg-transparent px-2 text-sm outline-none placeholder:text-stone-400" />
          <button onClick={capture} className="grid size-10 shrink-0 place-items-center rounded-xl bg-violet-600 text-white hover:bg-violet-700" aria-label="Capture idea">{captured ? <CheckCircle2 className="size-4" /> : <ArrowUpRight className="size-4" />}</button>
        </div>
      </div>
    </section>

    <div className="mb-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {[
        { label: "Milestone progress", value: `${progress}%`, note: `${done} of ${work.length} items done`, icon: CheckCircle2, color: "text-emerald-600", href: "/board" },
        { label: "Active work", value: active.length, note: "Across 4 product areas", icon: FolderKanban, color: "text-blue-600", href: "/board" },
        { label: "Blocked", value: blocked.length, note: blocked[0]?.title ?? "Nothing blocked", icon: CircleAlert, color: blocked.length ? "text-rose-600" : "text-stone-400", href: "/board" },
        { label: "Waiting approval", value: pending.length, note: "AI-proposed updates", icon: Inbox, color: "text-violet-600", href: "/approvals" },
      ].map((stat) => <Link href={stat.href} key={stat.label} className="surface group p-4 transition hover:-translate-y-0.5 hover:shadow-md">
        <div className="mb-5 flex items-center justify-between"><div className={`grid size-9 place-items-center rounded-xl bg-stone-50 ${stat.color}`}><stat.icon className="size-[18px]" /></div><ArrowUpRight className="size-4 text-stone-300 group-hover:text-stone-600" /></div>
        <div className="text-2xl font-semibold tracking-tight">{stat.value}</div><div className="mt-1 text-xs font-medium text-stone-700">{stat.label}</div><div className="mt-1 truncate text-[11px] text-stone-400">{stat.note}</div>
      </Link>)}
    </div>

    <div className="grid gap-6 xl:grid-cols-[1.45fr_.8fr]">
      <div className="space-y-6">
        <section className="surface overflow-hidden">
          <div className="flex items-center justify-between border-b border-stone-100 px-5 py-4"><div><h2 className="text-sm font-semibold">Active features</h2><p className="mt-0.5 text-[11px] text-stone-400">Work currently moving through delivery</p></div><Link href="/board" className="flex items-center gap-1 text-xs font-semibold text-violet-600">View board <ArrowRight className="size-3" /></Link></div>
          <div className="divide-y divide-stone-100">
            {active.slice(0, 4).map((item) => <Link href={`/tasks/${item.id}`} key={item.id} className="group flex items-center gap-4 px-5 py-4 hover:bg-stone-50/70">
              <div className="hidden size-9 place-items-center rounded-xl bg-stone-50 text-stone-400 sm:grid">{item.type === "task" ? <CheckCircle2 className="size-4" /> : <FolderKanban className="size-4" />}</div>
              <div className="min-w-0 flex-1"><div className="flex items-center gap-2"><h3 className="truncate text-sm font-medium">{item.title}</h3><TypeBadge type={item.type} /></div><p className="mt-1 truncate text-[11px] text-stone-400">{item.area} · Updated {relativeDate(item.updatedAt)}</p></div>
              <PriorityDot priority={item.priority} /><span className="hidden rounded-full bg-stone-100 px-2.5 py-1 text-[10px] font-semibold text-stone-600 sm:inline">{item.workStatus}</span><ArrowRight className="size-4 text-stone-300 group-hover:text-stone-600" />
            </Link>)}
          </div>
        </section>
        <section className="surface overflow-hidden">
          <div className="flex items-center justify-between border-b border-stone-100 px-5 py-4"><div><h2 className="text-sm font-semibold">Fresh ideas</h2><p className="mt-0.5 text-[11px] text-stone-400">Captured now, structured for later</p></div><Link href="/brain?type=idea" className="flex items-center gap-1 text-xs font-semibold text-violet-600">All ideas <ArrowRight className="size-3" /></Link></div>
          <div className="grid gap-px bg-stone-100 sm:grid-cols-2">
            {ideas.map((item) => <Link href="/brain" key={item.id} className="bg-white p-5 hover:bg-stone-50"><div className="flex items-start justify-between"><div className="grid size-8 place-items-center rounded-lg bg-amber-50 text-amber-600"><Lightbulb className="size-4" /></div><TruthBadge status={item.truthStatus} /></div><h3 className="mt-4 text-sm font-semibold">{item.title}</h3><p className="mt-1 line-clamp-2 text-xs leading-5 text-stone-500">{item.summary}</p><div className="mt-4 text-[10px] font-semibold uppercase tracking-wider text-stone-400">{item.area}</div></Link>)}
          </div>
        </section>
      </div>

      <div className="space-y-6">
        <section className="surface overflow-hidden">
          <div className="flex items-center justify-between border-b border-stone-100 px-5 py-4"><div><h2 className="text-sm font-semibold">Agent activity</h2><p className="mt-0.5 text-[11px] text-stone-400">Shared work across tools</p></div><Bot className="size-4 text-violet-500" /></div>
          <div className="p-5"><div className="relative space-y-5 before:absolute before:bottom-2 before:left-[15px] before:top-2 before:w-px before:bg-stone-100">
            {project.activity.map((activity) => <div key={activity.id} className="relative flex gap-3"><div className="z-10 grid size-8 shrink-0 place-items-center rounded-full border border-stone-200 bg-white text-[10px] font-bold text-violet-700">{activity.agent.slice(0, 1)}</div><div className="min-w-0 pt-0.5"><p className="text-xs leading-5"><span className="font-semibold">{activity.agent}</span> <span className="text-stone-500">{activity.action}</span></p><p className="truncate text-xs font-medium text-stone-700">{activity.target}</p><p className="mt-0.5 flex items-center gap-1 text-[10px] text-stone-400"><Clock3 className="size-3" />{activity.time}</p></div></div>)}
          </div></div>
        </section>
        <section className="surface overflow-hidden">
          <div className="flex items-center justify-between border-b border-stone-100 px-5 py-4"><div><h2 className="text-sm font-semibold">Recent decisions</h2><p className="mt-0.5 text-[11px] text-stone-400">Approved project truth</p></div><Link href="/brain?type=decision" className="text-xs font-semibold text-violet-600">View all</Link></div>
          <div className="divide-y divide-stone-100">{decisions.map((item) => <div key={item.id} className="px-5 py-3.5"><div className="flex items-center gap-2"><span className="size-1.5 rounded-full bg-emerald-500" /><h3 className="text-xs font-semibold">{item.title}</h3></div><p className="ml-3.5 mt-1 line-clamp-2 text-[11px] leading-4 text-stone-500">{item.summary}</p></div>)}</div>
        </section>
      </div>
    </div>
  </div>;
}
