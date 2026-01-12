export type ScanOptions = {
    repoPath: string;
    configPath?: string;
    includeGlobs?: string[];
    excludeGlobs?: string[];
    tsconfigPath?: string;
};
export type Severity = "info" | "warn" | "error";
export type Range = {
    start: {
        line: number;
        col: number;
    };
    end: {
        line: number;
        col: number;
    };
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
    repo: {
        path: string;
        commitHash?: string;
        scannedAt: string;
    };
    stats: {
        filesScanned: number;
        durationMs: number;
    };
    findings: Finding[];
    derived: Derived;
};
export declare function scanRepo(options: ScanOptions): Promise<ScanResult>;
//# sourceMappingURL=index.d.ts.map