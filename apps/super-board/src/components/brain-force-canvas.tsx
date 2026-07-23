"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import ForceGraph3D, { type ForceGraphMethods, type NodeObject } from "react-force-graph-3d";
import SpriteText from "three-spritetext";
import * as THREE from "three";
import type { ProjectData, ProjectEntity } from "@/lib/domain";

type BrainNode = {
  id: string;
  label: string;
  kind: ProjectEntity["type"] | "project";
  status?: ProjectEntity["truthStatus"];
  entity?: ProjectEntity;
  color: string;
  size: number;
};

type BrainLink = {
  source: string;
  target: string;
  color: string;
};

const typeColors: Partial<Record<ProjectEntity["type"], string>> = {
  idea: "#8b5cf6",
  feature: "#2563eb",
  task: "#06b6d4",
  decision: "#22c55e",
  knowledge: "#64748b",
  architecture: "#0ea5e9",
  risk: "#ef4444",
  question: "#f59e0b",
  goal: "#3b82f6",
};

export interface BrainForceGraphProps {
  items: ProjectEntity[];
  project: ProjectData;
  selectedId: string | null;
  onSelect: (item: ProjectEntity | null) => void;
}

export function BrainForceCanvas({ items, project, selectedId, onSelect }: BrainForceGraphProps) {
  const graphRef = useRef<ForceGraphMethods<BrainNode, BrainLink> | undefined>(undefined);
  const containerRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ width: 900, height: 680 });
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const observer = new ResizeObserver(([entry]) => {
      setSize({ width: Math.max(entry.contentRect.width, 320), height: 680 });
    });
    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  const graphData = useMemo(() => {
    const visibleIds = new Set(items.map((item) => item.id));
    const nodes: BrainNode[] = [
      { id: "project-root", label: project.name, kind: "project", color: "#2563eb", size: 8 },
      ...items.map((item) => ({
        id: item.id,
        label: item.title,
        kind: item.type,
        status: item.truthStatus,
        entity: item,
        color: item.truthStatus === "approved" ? "#06b6d4" : (typeColors[item.type] ?? "#64748b"),
        size: item.type === "goal" ? 4.5 : 3.2,
      })),
    ];
    const links: BrainLink[] = items.map((item) => ({
      source: "project-root",
      target: item.id,
      color: item.truthStatus === "approved" ? "#67e8f9" : "#c4b5fd",
    }));
    for (const item of items) {
      for (const dependency of item.dependencies ?? []) {
        if (visibleIds.has(dependency)) links.push({ source: dependency, target: item.id, color: "#94a3b8" });
      }
    }
    return { nodes, links };
  }, [items, project.name]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      graphRef.current?.cameraPosition(
        { x: 0, y: 0, z: 175 },
        { x: 0, y: 0, z: 0 },
        900,
      );
    }, 1200);
    return () => window.clearTimeout(timer);
  }, [graphData]);

  function nodeObject(node: NodeObject<BrainNode>) {
    const group = new THREE.Group();
    const active = selectedId === node.id || hoveredId === node.id;
    const geometry = new THREE.SphereGeometry(node.size, 24, 24);
    const material = new THREE.MeshStandardMaterial({
      color: node.color,
      emissive: node.color,
      emissiveIntensity: active ? 0.85 : 0.34,
      metalness: 0.18,
      roughness: 0.28,
    });
    group.add(new THREE.Mesh(geometry, material));

    const halo = new THREE.Mesh(
      new THREE.SphereGeometry(node.size * 1.38, 18, 18),
      new THREE.MeshBasicMaterial({
        color: node.color,
        transparent: true,
        opacity: active ? 0.15 : 0.045,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    );
    group.add(halo);

    const compactLabel = node.label.length > 32 ? `${node.label.slice(0, 30)}…` : node.label;
    const label = new SpriteText(active ? node.label : compactLabel);
    label.color = "#0f172a";
    label.textHeight = node.kind === "project" ? 3.4 : active ? 2.8 : 2.15;
    label.backgroundColor = active ? "rgba(255,255,255,.98)" : "rgba(255,255,255,.9)";
    label.padding = active ? 2 : 1.6;
    label.borderRadius = 2.5;
    label.position.set(0, node.size + (active ? 5.4 : 4.2), 2);
    label.renderOrder = 1000;
    label.material.depthTest = false;
    label.material.depthWrite = false;
    group.add(label);
    return group;
  }

  function flyToNode(node: NodeObject<BrainNode>) {
    if (node.entity) onSelect(node.entity); else onSelect(null);
    if (node.x == null || node.y == null || node.z == null) return;
    const distance = 75;
    const length = Math.hypot(node.x, node.y, node.z) || 1;
    const ratio = 1 + distance / length;
    graphRef.current?.cameraPosition(
      { x: node.x * ratio, y: node.y * ratio, z: node.z * ratio },
      { x: node.x, y: node.y, z: node.z },
      1100,
    );
  }

  return <section ref={containerRef} className="brain-force-shell surface relative h-[680px] overflow-hidden">
    <div className="brain-force-grid pointer-events-none absolute inset-0" />
    <ForceGraph3D<BrainNode, BrainLink>
      ref={graphRef}
      width={size.width}
      height={size.height}
      graphData={graphData}
      backgroundColor="rgba(0,0,0,0)"
      showNavInfo={false}
      nodeThreeObject={nodeObject}
      nodeThreeObjectExtend={false}
      linkColor={(link) => link.color}
      linkOpacity={0.48}
      linkWidth={(link) => selectedId && (link.source === selectedId || link.target === selectedId) ? 2.2 : 0.8}
      linkDirectionalParticles={2}
      linkDirectionalParticleColor={(link) => link.color}
      linkDirectionalParticleSpeed={0.004}
      linkDirectionalParticleWidth={1.4}
      linkDirectionalParticleResolution={6}
      d3AlphaDecay={0.025}
      d3VelocityDecay={0.28}
      dagMode="radialout"
      dagLevelDistance={52}
      warmupTicks={80}
      cooldownTicks={260}
      enableNodeDrag
      enableNavigationControls
      onNodeHover={(node) => setHoveredId(node?.id == null ? null : String(node.id))}
      onNodeClick={flyToNode}
      onNodeRightClick={(node, event) => { event.preventDefault(); flyToNode(node); }}
      onEngineStop={() => graphRef.current?.cameraPosition(
        { x: 0, y: 0, z: 175 },
        { x: 0, y: 0, z: 0 },
        900,
      )}
    />
    <div className="pointer-events-none absolute left-4 top-4 rounded-xl border border-white/80 bg-white/72 px-3 py-2 font-mono text-[8px] uppercase tracking-[.18em] text-slate-500 shadow-sm backdrop-blur-xl">
      <span className="mr-2 inline-block size-1.5 animate-pulse rounded-full bg-cyan-500" />Live force simulation
    </div>
    <div className="pointer-events-none absolute bottom-4 left-4 right-4 flex flex-wrap gap-x-4 gap-y-1 rounded-xl border border-white/80 bg-white/72 px-3 py-2 font-mono text-[8px] text-slate-500 shadow-sm backdrop-blur-xl">
      <span>Drag · rotate</span><span>Scroll · zoom</span><span>Click · fly to node</span><span>Right click · focus</span>
    </div>
  </section>;
}
