import type { ExperiencePlan } from "@bob/shared";

export type QaIssue = {
  severity: "info" | "warning" | "error";
  message: string;
};

export function evaluatePlan(plan: ExperiencePlan): QaIssue[] {
  const issues: QaIssue[] = [];

  if (plan.blueprint.sections.length < 4) {
    issues.push({
      severity: "warning",
      message: "Generated experience should include at least four section beats."
    });
  }

  if (!plan.qa.mobileFallback) {
    issues.push({
      severity: "error",
      message: "Mobile fallback is required for WebGL-heavy experiences."
    });
  }

  return issues;
}

