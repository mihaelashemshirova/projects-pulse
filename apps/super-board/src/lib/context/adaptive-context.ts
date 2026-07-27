export type RuleStrength = "mandatory" | "advisory";
export type ContextSensitivity = "public" | "internal" | "restricted";
export type DetailLevel = "concise" | "balanced" | "guided";

export interface ContextActor {
  personId: string;
  organizationId: string;
  teamIds: string[];
  roleIds: string[];
  capabilities: string[];
  preferences: {
    detailLevel: DetailLevel;
    oneNextAction?: boolean;
  };
}

export interface ContextScope {
  organizationId: string;
  teamId?: string;
  roleId?: string;
  projectId?: string;
  phaseId?: string;
  taskId?: string;
}

export interface ContextRule {
  id: string;
  title: string;
  content: string;
  strength: RuleStrength;
  priority: number;
  status: "draft" | "approved" | "archived";
  scope: ContextScope;
  sensitivity?: ContextSensitivity;
  requiredCapability?: string;
}

export interface ContextItem {
  id: string;
  kind: "goal" | "decision" | "knowledge" | "risk" | "task" | "file";
  title: string;
  content: string;
  projectId: string;
  phaseId?: string;
  taskId?: string;
  truthStatus: "draft" | "suggested" | "approved" | "archived";
  sensitivity: ContextSensitivity;
  requiredCapability?: string;
  relevance: number;
  tokenEstimate: number;
}

export interface ContextRequest {
  actor: ContextActor;
  projectId: string;
  phaseId?: string;
  taskId?: string;
  objective: string;
  tokenBudget: number;
}

export interface CompiledAdaptiveContext {
  objective: string;
  audience: {
    roleIds: string[];
    detailLevel: DetailLevel;
    oneNextAction: boolean;
  };
  mandatoryRules: ContextRule[];
  advisoryRules: ContextRule[];
  items: ContextItem[];
  excluded: Array<{ id: string; reason: "unapproved" | "permission" | "scope" | "budget" }>;
  estimatedTokens: number;
}

const hasCapability = (actor: ContextActor, required?: string) =>
  !required || actor.capabilities.includes(required);

function ruleApplies(rule: ContextRule, request: ContextRequest): boolean {
  const { scope } = rule;
  if (scope.organizationId !== request.actor.organizationId) return false;
  if (scope.teamId && !request.actor.teamIds.includes(scope.teamId)) return false;
  if (scope.roleId && !request.actor.roleIds.includes(scope.roleId)) return false;
  if (scope.projectId && scope.projectId !== request.projectId) return false;
  if (scope.phaseId && scope.phaseId !== request.phaseId) return false;
  if (scope.taskId && scope.taskId !== request.taskId) return false;
  return true;
}

function itemMatchesScope(item: ContextItem, request: ContextRequest): boolean {
  if (item.projectId !== request.projectId) return false;
  if (item.taskId && item.taskId !== request.taskId) return false;
  if (item.phaseId && item.phaseId !== request.phaseId) return false;
  return true;
}

export function compileAdaptiveContext(
  request: ContextRequest,
  rules: ContextRule[],
  candidates: ContextItem[],
): CompiledAdaptiveContext {
  const excluded: CompiledAdaptiveContext["excluded"] = [];
  const applicableRules = rules
    .filter((rule) => rule.status === "approved")
    .filter((rule) => ruleApplies(rule, request))
    .filter((rule) => {
      const allowed = hasCapability(request.actor, rule.requiredCapability);
      if (!allowed) excluded.push({ id: rule.id, reason: "permission" });
      return allowed;
    })
    .sort((a, b) => b.priority - a.priority || a.title.localeCompare(b.title));

  const mandatoryRules = applicableRules.filter((rule) => rule.strength === "mandatory");
  const advisoryRules = applicableRules.filter((rule) => rule.strength === "advisory");
  const ruleTokens = applicableRules.reduce((total, rule) => total + Math.ceil(rule.content.length / 4), 0);
  let remaining = Math.max(0, request.tokenBudget - ruleTokens);

  const eligible = candidates
    .filter((item) => {
      if (item.truthStatus !== "approved") {
        excluded.push({ id: item.id, reason: "unapproved" });
        return false;
      }
      if (!itemMatchesScope(item, request)) {
        excluded.push({ id: item.id, reason: "scope" });
        return false;
      }
      if (item.sensitivity === "restricted" && !hasCapability(request.actor, item.requiredCapability ?? "context:restricted")) {
        excluded.push({ id: item.id, reason: "permission" });
        return false;
      }
      if (!hasCapability(request.actor, item.requiredCapability)) {
        excluded.push({ id: item.id, reason: "permission" });
        return false;
      }
      return true;
    })
    .sort((a, b) => b.relevance - a.relevance || a.tokenEstimate - b.tokenEstimate);

  const items: ContextItem[] = [];
  for (const item of eligible) {
    if (item.tokenEstimate > remaining) {
      excluded.push({ id: item.id, reason: "budget" });
      continue;
    }
    items.push(item);
    remaining -= item.tokenEstimate;
  }

  return {
    objective: request.objective,
    audience: {
      roleIds: request.actor.roleIds,
      detailLevel: request.actor.preferences.detailLevel,
      oneNextAction: request.actor.preferences.oneNextAction ?? false,
    },
    mandatoryRules,
    advisoryRules,
    items,
    excluded,
    estimatedTokens: request.tokenBudget - remaining,
  };
}
