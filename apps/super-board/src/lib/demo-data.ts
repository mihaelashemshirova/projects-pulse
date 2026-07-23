import type { ProjectData } from "./domain";

const now = new Date("2026-07-13T12:00:00Z");
const date = (days: number) => new Date(now.getTime() - days * 86400000).toISOString();

export const demoProject: ProjectData = {
  id: "nova-workspace",
  name: "Nova Workspace",
  description: "A fictional local-first workspace that keeps software projects, decisions, and AI context connected.",
  milestone: "Public alpha · September 2026",
  entities: [
    { id: "goal-alpha", type: "goal", title: "Release the public alpha", summary: "Ship a useful desktop overview and connected project memory.", area: "Product", truthStatus: "approved", source: "Roadmap", updatedAt: date(2) },
    { id: "feat-scanner", type: "feature", title: "Local project scanner", summary: "Discover repositories without uploading their files.", area: "Desktop", truthStatus: "approved", workStatus: "Done", priority: "High", agent: "Codex", source: "Roadmap", updatedAt: date(1) },
    { id: "task-filters", type: "task", title: "Smart project filters", summary: "Filter projects by activity, favorites, and repository state.", area: "Desktop", truthStatus: "approved", workStatus: "Review", priority: "High", agent: "Claude", source: "Feature plan", updatedAt: date(0), objective: "Make a large project library easy to scan.", acceptanceCriteria: ["Favorites stay visible", "Filters combine predictably", "Empty states are clear"], tests: ["Filter state tests", "Keyboard navigation test"], files: ["src/App.tsx", "src/components/ProjectCard.tsx"] },
    { id: "task-context", type: "task", title: "Generate agent context", summary: "Create concise, tool-neutral context from approved project memory.", area: "Agents", truthStatus: "approved", workStatus: "In Progress", priority: "Critical", agent: "Codex", dependencies: ["feat-approval"], source: "Agent workflow", updatedAt: date(0), objective: "Give every coding assistant the same project truth.", acceptanceCriteria: ["Only approved items are included", "Output works in Codex and Claude Code", "Secrets are never copied"], tests: ["Context selection tests", "Secret redaction test"], files: ["src/lib/ai/prompt-generator.ts", "packages/super-brain-skill/SKILL.md"] },
    { id: "feat-approval", type: "feature", title: "Human approval queue", summary: "AI suggestions become project truth only after review.", area: "Memory", truthStatus: "approved", workStatus: "Done", priority: "High", source: "Roadmap", updatedAt: date(8) },
    { id: "idea-timeline", type: "idea", title: "Decision timeline", summary: "Travel through the decisions that shaped a project.", area: "Memory", truthStatus: "draft", workStatus: "Ideas", priority: "High", source: "Quick capture", updatedAt: date(0), tags: ["history", "decisions"] },
    { id: "idea-map", type: "idea", title: "Semantic map layers", summary: "Reveal features, tasks, conversations, and files as the camera moves deeper.", area: "Brain", truthStatus: "draft", workStatus: "Future", priority: "Medium", source: "Design exploration", updatedAt: date(4), tags: ["3d", "navigation"] },
    { id: "idea-git", type: "idea", title: "Git activity signals", summary: "Summarize branches, changes, and recent commits locally.", area: "Integrations", truthStatus: "suggested", workStatus: "Planned", priority: "High", source: "User research", updatedAt: date(2), tags: ["git", "local-first"] },
    { id: "idea-widget", type: "idea", title: "Compact desktop widget", summary: "Keep the most important projects visible without opening a full dashboard.", area: "Desktop", truthStatus: "draft", workStatus: "Future", priority: "Medium", source: "Quick capture", updatedAt: date(7) },
    { id: "feat-brain", type: "feature", title: "Interactive project brain", summary: "Explore ideas and decisions through a dynamic 3D knowledge graph.", area: "Brain", truthStatus: "approved", workStatus: "Ready", priority: "High", agent: "Claude", source: "Roadmap", updatedAt: date(1) },
    { id: "task-installer", type: "task", title: "Cross-platform installer", summary: "Package predictable installers for Windows, macOS, and Linux.", area: "Delivery", truthStatus: "approved", workStatus: "Blocked", priority: "High", dependencies: ["decision-storage"], source: "Release plan", updatedAt: date(3) },
    { id: "feat-summary", type: "feature", title: "Weekly project pulse", summary: "Highlight activity, blockers, and the next useful action.", area: "Analytics", truthStatus: "approved", workStatus: "Planned", priority: "Medium", source: "Roadmap", updatedAt: date(5) },
    { id: "decision-electron", type: "decision", title: "Use Electron and React", summary: "A desktop shell provides filesystem access while React keeps the interface portable.", area: "Architecture", truthStatus: "approved", source: "Architecture discussion", updatedAt: date(24), tags: ["desktop"] },
    { id: "decision-local", type: "decision", title: "Local-first by default", summary: "Project scanning and memory stay on the user's machine unless they explicitly export.", area: "Architecture", truthStatus: "approved", source: "Privacy review", updatedAt: date(22), tags: ["privacy"] },
    { id: "decision-storage", type: "decision", title: "Use readable Markdown memory", summary: "Durable project truth should remain inspectable and portable.", area: "Memory", truthStatus: "approved", source: "Architecture discussion", updatedAt: date(15) },
    { id: "decision-graph", type: "decision", title: "Use a Three.js force graph", summary: "The Brain uses spatial navigation while labels remain readable at practical zoom levels.", area: "Brain", truthStatus: "approved", source: "Design review", updatedAt: date(10) },
    { id: "decision-visual", type: "decision", title: "Shared technical palette", summary: "Use cold whites, violet, cyan, and blue across both applications.", area: "Design", truthStatus: "approved", source: "Design review", updatedAt: date(12) },
    { id: "arch-boundary", type: "architecture", title: "Filesystem access stays in the desktop process", summary: "The renderer receives only the project metadata it needs through a narrow bridge.", area: "Architecture", truthStatus: "approved", source: "Security review", updatedAt: date(9), tags: ["privacy", "security"] },
    { id: "risk-scale", type: "risk", title: "Large graphs can become noisy", summary: "Clustering and level-of-detail rules are needed before rendering thousands of nodes.", area: "Brain", truthStatus: "approved", source: "Risk workshop", updatedAt: date(6) },
    { id: "question-sync", type: "question", title: "Should optional sync be end-to-end encrypted?", summary: "Validate whether collaboration belongs in the core product or a separate extension.", area: "Integrations", truthStatus: "draft", source: "Product discussion", updatedAt: date(1) }
  ],
  proposals: [
    { id: "p1", type: "decision", title: "Keep scanner rules configurable", summary: "Let users exclude parent folders and generated repositories without changing code.", source: "Scanner agent run", area: "Desktop", createdAt: date(0), status: "pending" },
    { id: "p2", type: "risk", title: "Generated files may look like projects", summary: "Detection needs confidence signals before a folder appears in the overview.", source: "Scanner review", area: "Desktop", createdAt: date(0), status: "pending" },
    { id: "p3", type: "task", title: "Add graph keyboard controls", summary: "Provide accessible navigation alongside drag, zoom, and camera flight.", source: "Accessibility review", area: "Brain", createdAt: date(1), status: "pending" },
    { id: "p4", type: "knowledge", title: "Users prefer one shared source of truth", summary: "Interviews favored a small approved memory over replaying entire chat histories.", source: "Research synthesis", area: "Memory", createdAt: date(2), status: "deferred" }
  ],
  activity: [
    { id: "a1", agent: "Codex", action: "implemented", target: "Context generator", time: "12 min ago", status: "completed" },
    { id: "a2", agent: "Claude", action: "opened review", target: "Smart project filters", time: "38 min ago", status: "waiting" },
    { id: "a3", agent: "Codex", action: "analyzed", target: "Graph label readability", time: "2 hr ago", status: "completed" },
    { id: "a4", agent: "Researcher", action: "synthesized", target: "Project workflow interviews", time: "Yesterday", status: "completed" }
  ]
};
