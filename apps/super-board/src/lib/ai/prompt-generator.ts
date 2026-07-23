import type { ProjectData } from "@/lib/domain";
import { adaptForRole, compileContext, type ModelTarget } from "./context-compiler";
import { retrieveKnowledge } from "./knowledge-retrieval";
import { renderForModel } from "./model-adapters";

export function generateTaskPrompt(project: ProjectData, taskId: string, model: ModelTarget = "codex") {
  const task = project.entities.find((item) => item.id === taskId);
  if (!task) throw new Error("Task not found");
  const knowledge = retrieveKnowledge(project, { entityId: taskId, area: task.area, text: task.objective ?? task.summary, limit: 10 });
  const context = adaptForRole(compileContext(project, `Task: ${task.title}\n${task.objective ?? task.summary}`, knowledge, task), "developer");
  const acceptance = task.acceptanceCriteria?.map((item) => `- ${item}`).join("\n") ?? "- Confirm acceptance criteria before implementation";
  const tests = task.tests?.map((item) => `- ${item}`).join("\n") ?? "- Add and run appropriate tests";
  return `${renderForModel(context, model)}\n\nACCEPTANCE CRITERIA\n${acceptance}\n\nREQUIRED TESTS\n${tests}\n\nEXPECTED COMPLETION REPORT\n1. Summary of implementation\n2. Files changed and why\n3. Commands/tests run and results\n4. Known limitations or follow-ups\n5. Proposed Project Brain updates (do not mark them approved)`;
}
