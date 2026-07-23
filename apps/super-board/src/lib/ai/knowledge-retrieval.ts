import type { ProjectData, ProjectEntity } from "@/lib/domain";

export interface RetrievalQuery { area?: string; entityId?: string; text?: string; types?: ProjectEntity["type"][]; limit?: number }

export function retrieveKnowledge(project: ProjectData, query: RetrievalQuery): ProjectEntity[] {
  const anchor = query.entityId ? project.entities.find((item) => item.id === query.entityId) : undefined;
  const terms = `${query.text ?? ""} ${anchor?.title ?? ""} ${anchor?.summary ?? ""}`.toLowerCase().split(/\W+/).filter((term) => term.length > 3);
  return project.entities
    .filter((item) => item.truthStatus === "approved")
    .filter((item) => !query.types || query.types.includes(item.type))
    .map((item) => {
      let score = 0;
      if (item.area === (query.area ?? anchor?.area)) score += 6;
      if (["decision", "architecture", "goal"].includes(item.type)) score += 2;
      const haystack = `${item.title} ${item.summary} ${item.tags?.join(" ")}`.toLowerCase();
      score += terms.filter((term) => haystack.includes(term)).length * 2;
      score += Math.max(0, 2 - (Date.now() - new Date(item.updatedAt).getTime()) / 86400000 / 30);
      return { item, score };
    })
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, query.limit ?? 12)
    .map(({ item }) => item);
}
