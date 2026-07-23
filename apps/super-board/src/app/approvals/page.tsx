"use client";

import { Archive, Check, CheckCheck, Clock3, Inbox, Pencil, ShieldCheck, X } from "lucide-react";
import { useState } from "react";
import { useProject } from "@/components/project-provider";
import { EmptyState, PageHeader, TypeBadge } from "@/components/ui";
import { relativeDate } from "@/lib/utils";

type Tab = "pending" | "deferred" | "reviewed";

export default function ApprovalsPage() {
  const { project, reviewProposal } = useProject();
  const [tab, setTab] = useState<Tab>("pending");
  const [selected, setSelected] = useState<string[]>([]);
  const items = project.proposals.filter((item) => tab === "reviewed" ? ["approved", "rejected"].includes(item.status) : item.status === tab);
  const pendingCount = project.proposals.filter((item) => item.status === "pending").length;
  function select(id: string) { setSelected((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]); }
  function approveSelected() { selected.forEach((id) => reviewProposal(id, "approved")); setSelected([]); }

  return <div className="page-enter mx-auto max-w-[1200px] px-4 py-7 sm:px-7 sm:py-9">
    <PageHeader eyebrow="Human-approved truth" title="Approval inbox" description="AI can propose. You decide what becomes trusted project knowledge." actions={selected.length > 0 ? <button onClick={approveSelected} className="flex items-center gap-2 rounded-xl bg-violet-600 px-4 py-2.5 text-xs font-semibold text-white"><CheckCheck className="size-4" />Approve {selected.length}</button> : <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-[11px] font-medium text-emerald-700"><ShieldCheck className="size-4" />Human review enforced</div>} />
    <div className="mb-5 flex items-center gap-1 rounded-xl border border-stone-200 bg-white p-1.5">{(["pending", "deferred", "reviewed"] as Tab[]).map((item) => <button key={item} onClick={() => setTab(item)} className={`flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-medium capitalize ${tab === item ? "bg-stone-900 text-white" : "text-stone-500 hover:bg-stone-50"}`}>{item}{item === "pending" && pendingCount > 0 && <span className={`rounded-full px-1.5 py-0.5 text-[9px] ${tab === item ? "bg-white/15" : "bg-violet-100 text-violet-700"}`}>{pendingCount}</span>}</button>)}</div>
    <div className="space-y-3">{items.map((item) => <article key={item.id} className="surface p-5">
      <div className="flex gap-4"><button onClick={() => select(item.id)} className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-md border ${selected.includes(item.id) ? "border-violet-600 bg-violet-600 text-white" : "border-stone-300 text-transparent"}`}><Check className="size-3" /></button><div className="min-w-0 flex-1"><div className="flex flex-wrap items-center gap-2"><TypeBadge type={item.type} /><span className="text-[10px] font-semibold uppercase tracking-wider text-stone-400">{item.area}</span><span className="ml-auto flex items-center gap-1 text-[10px] text-stone-400"><Clock3 className="size-3" />{relativeDate(item.createdAt)}</span></div><h2 className="mt-3 text-sm font-semibold">{item.title}</h2><p className="mt-1.5 text-xs leading-5 text-stone-500">{item.summary}</p><div className="mt-4 flex flex-col gap-3 border-t border-stone-100 pt-4 sm:flex-row sm:items-center"><p className="min-w-0 flex-1 truncate text-[10px] text-stone-400">Proposed by <strong className="font-medium text-stone-600">{item.source}</strong></p>{item.status === "pending" && <div className="flex items-center gap-1.5"><button onClick={() => reviewProposal(item.id, "deferred")} className="rounded-lg p-2 text-stone-400 hover:bg-stone-100" title="Defer"><Archive className="size-4" /></button><button className="flex items-center gap-1.5 rounded-lg border border-stone-200 px-3 py-2 text-[10px] font-semibold text-stone-600"><Pencil className="size-3" />Edit</button><button onClick={() => reviewProposal(item.id, "rejected")} className="flex items-center gap-1.5 rounded-lg border border-rose-100 px-3 py-2 text-[10px] font-semibold text-rose-600"><X className="size-3" />Reject</button><button onClick={() => reviewProposal(item.id, "approved")} className="flex items-center gap-1.5 rounded-lg bg-violet-600 px-3 py-2 text-[10px] font-semibold text-white"><Check className="size-3" />Approve</button></div>}{item.status !== "pending" && <span className={`rounded-full px-2.5 py-1 text-[10px] font-semibold capitalize ${item.status === "approved" ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-600"}`}>{item.status}</span>}</div></div></div>
    </article>)}{items.length === 0 && <div className="surface"><EmptyState icon={<Inbox className="size-5" />} title={tab === "pending" ? "Inbox zero" : `No ${tab} proposals`} text={tab === "pending" ? "Every proposed Project Brain update has been reviewed." : "Items will appear here as you review AI suggestions."} /></div>}</div>
  </div>;
}
