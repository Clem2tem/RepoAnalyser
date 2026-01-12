import type { Derived, Finding, Severity } from "../index.js";

const SEVERITIES: Severity[] = ["info", "warn", "error"];

export function computeDerived(findings: Finding[]): Derived {
  const summaryBySeverity: Record<Severity, number> = {
    info: 0,
    warn: 0,
    error: 0,
  };

  const summaryByRule: Record<string, number> = {};

  for (const f of findings) {
    summaryBySeverity[f.severity] += 1;

    const key = `${f.ruleId}:${f.severity}`;
    summaryByRule[key] = (summaryByRule[key] ?? 0) + 1;
  }

  // Penalties (V1): keep ratio 5 warns = 1 error
  const errorPenalty = 10;
  const warnPenalty = 2;
  const infoPenalty = 0;

  const errors = summaryBySeverity.error;
  const warns = summaryBySeverity.warn;
  const infos = summaryBySeverity.info;

  const penalty = errors * errorPenalty + warns * warnPenalty + infos * infoPenalty;
  let rawScore = 100 - penalty;
  if (rawScore < 0) rawScore = 0;

  // Clamp by highest severity present (hybrid model)
  let maxScore = 100;
  if (errors > 0) maxScore = 50;
  else if (warns > 0) maxScore = 80;

  const score = Math.min(rawScore, maxScore);

  // Sanity: ensure all severities exist even if unused
  for (const s of SEVERITIES) {
    summaryBySeverity[s] = summaryBySeverity[s] ?? 0;
  }

  return {
    score,
    summaryByRule,
    summaryBySeverity,
  };
}
