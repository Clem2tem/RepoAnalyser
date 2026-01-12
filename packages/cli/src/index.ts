#!/usr/bin/env node
import { Command } from "commander";
import { writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { scanRepo, type ScanResult } from "@clementdt/repo-cleaner-core";

const program = new Command();

program
  .name("repo-cleaner")
  .description("Audit a repository and generate an actionable report.")
  .version("0.0.1");

program
  .command("scan")
  .argument("[path]", "Path to the repository to scan", ".")
  .option("-o, --output <file>", "Output JSON report file", "repo-cleaner-report.json")
  .action(async (pathArg: string, opts: { output: string }) => {
    const repoPath = resolve(process.cwd(), pathArg);
    const startedAt = Date.now();

    const result: ScanResult = await scanRepo({ repoPath });

    const durationMs = Date.now() - startedAt;
    // If core is still returning durationMs=0 in stub, we can at least show CLI duration here.
    // Later we’ll move timing inside core when real scanning exists.
    const enriched: ScanResult = {
      ...result,
      stats: { ...result.stats, durationMs: result.stats.durationMs || durationMs },
    };

    await writeFile(opts.output, JSON.stringify(enriched, null, 2), "utf-8");

    const sev = enriched.derived.summaryBySeverity;
    console.log(`Score: ${enriched.derived.score}/100`);
    console.log(`Findings: error=${sev.error}, warn=${sev.warn}, info=${sev.info}`);
    console.log(`Report written to: ${opts.output}`);
  });

program.parseAsync(process.argv);
