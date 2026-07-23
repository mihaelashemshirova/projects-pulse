"use client";

import dynamic from "next/dynamic";
import type { BrainForceGraphProps } from "./brain-force-canvas";

const BrainForceCanvas = dynamic(
  () => import("./brain-force-canvas").then((module) => module.BrainForceCanvas),
  {
    ssr: false,
    loading: () => <div className="brain-force-shell surface grid h-[680px] place-items-center font-mono text-[10px] uppercase tracking-[.18em] text-slate-400">Initializing neural space…</div>,
  },
);

export function BrainForceGraph(props: BrainForceGraphProps) {
  return <BrainForceCanvas {...props} />;
}
