export async function scanRepo(options) {
    // V1 stub: returns a valid shape without doing any real scanning yet.
    // This allows the CLI + tests to be built on top of a stable API.
    const result = {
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
//# sourceMappingURL=index.js.map