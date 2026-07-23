"use client";

import { ArrowRight, Brain, Check, Sparkles } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useProject } from "@/components/project-provider";
import { PageHeader } from "@/components/ui";

export default function NewProjectPage() {
  const { createProject, resetDemo } = useProject();
  const router = useRouter();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  function create() { if (!name.trim() || !description.trim()) return; createProject(name.trim(), description.trim()); router.push("/"); }
  function demo() { resetDemo(); router.push("/"); }
  return <div className="page-enter mx-auto max-w-4xl px-4 py-9 sm:px-7"><PageHeader eyebrow="New workspace" title="Create a Project Brain" description="Start with a clear product premise. Ideas, decisions and delivery work will grow around it." />
    <div className="grid gap-5 md:grid-cols-[1fr_260px]"><section className="surface p-6"><label className="block"><span className="mb-2 block text-[10px] font-semibold uppercase tracking-wider text-stone-400">Project name</span><input value={name} onChange={(e) => setName(e.target.value)} placeholder="Acme OS" className="w-full rounded-xl border border-stone-200 bg-stone-50 px-4 py-3 text-sm outline-none focus:border-violet-300 focus:ring-4 focus:ring-violet-50" /></label><label className="mt-5 block"><span className="mb-2 block text-[10px] font-semibold uppercase tracking-wider text-stone-400">What are you building?</span><textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="A concise product vision in natural language…" className="min-h-36 w-full resize-none rounded-xl border border-stone-200 bg-stone-50 px-4 py-3 text-sm leading-6 outline-none focus:border-violet-300 focus:ring-4 focus:ring-violet-50" /></label><button onClick={create} disabled={!name.trim() || !description.trim()} className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-violet-600 py-3 text-xs font-semibold text-white disabled:cursor-not-allowed disabled:opacity-40">Create project <ArrowRight className="size-4" /></button></section>
      <aside className="space-y-4"><div className="surface p-5"><div className="grid size-10 place-items-center rounded-xl bg-violet-50 text-violet-600"><Brain className="size-5" /></div><h2 className="mt-4 text-sm font-semibold">What happens next</h2><div className="mt-3 space-y-3">{["Capture ideas naturally", "Approve your first truths", "Build a visual roadmap", "Generate focused agent prompts"].map((item) => <div key={item} className="flex items-start gap-2 text-[11px] leading-4 text-stone-500"><Check className="mt-0.5 size-3 shrink-0 text-emerald-500" />{item}</div>)}</div></div><button onClick={demo} className="surface flex w-full items-center gap-3 p-4 text-left hover:border-violet-200"><div className="grid size-8 place-items-center rounded-lg bg-violet-50 text-violet-600"><Sparkles className="size-4" /></div><div><div className="text-xs font-semibold">Explore Nova Workspace</div><div className="mt-0.5 text-[10px] text-stone-400">Load the fictional demo</div></div></button></aside>
    </div>
  </div>;
}
