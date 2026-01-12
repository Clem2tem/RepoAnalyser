export type ScanOptions = {
  repoPath: string;
  configPath?: string;
  includeGlobs?: string[];
  excludeGlobs?: string[];
  tsconfigPath?: string;
};

export type Severity = "info" | "warn" | "error";

export type Range = {
  start: { line: number; col: number };
  end: { line: number; col: number };
};

export type Finding = {
  ruleId: string;
  fingerprint: string;
  severity: Severity;
  message: string;
  filePath: string;
  range?: Range;
  suggestion?: string;
};

export type Derived = {
  score: number;
  summaryByRule: Record<string, number>;
  summaryBySeverity: Record<Severity, number>;
};

export type ScanResult = {
  repo: { path: string; commitHash?: string; scannedAt: string };
  stats: { filesScanned: number; durationMs: number };
  findings: Finding[];
  derived: Derived;
};

export async function scanRepo(options: ScanOptions): Promise<ScanResult> {
  // V1 stub: returns a valid shape without doing any real scanning yet.
  // This allows the CLI + tests to be built on top of a stable API.
  const result: ScanResult = {
    repo: {
      path: options.repoPath,
      commitHash: undefined,
      scannedAt: new Date().toISOString(),
    },
    stats: {
      filesScanned: 0,
      durationMs: 0,
    },
    findings: [],
    derived: {
      score: 100,
      summaryByRule: {},
      summaryBySeverity: { info: 0, warn: 0, error: 0 },
    },
  };

  return result;
}
