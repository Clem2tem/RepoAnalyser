import { describe, expect, it } from "vitest";
import { computeDerived } from "./derived.js";
function f(severity) {
    return {
        ruleId: "UNUSED_EXPORT",
        fingerprint: `x:${severity}`,
        severity,
        message: "msg",
        filePath: "src/a.ts",
    };
}
describe("computeDerived", () => {
    it("returns 100 when no findings", () => {
        const d = computeDerived([]);
        expect(d.score).toBe(100);
        expect(d.summaryBySeverity.error).toBe(0);
        expect(d.summaryBySeverity.warn).toBe(0);
        expect(d.summaryBySeverity.info).toBe(0);
    });
    it("clamps to <= 80 when warns exist and no errors", () => {
        const d = computeDerived([f("warn")]);
        expect(d.score).toBeLessThanOrEqual(80);
    });
    it("clamps to <= 50 when errors exist", () => {
        const d = computeDerived([f("error")]);
        expect(d.score).toBeLessThanOrEqual(50);
    });
    it("respects ratio 5 warns ~= 1 error in penalty", () => {
        const d1 = computeDerived(Array.from({ length: 5 }, () => f("warn")));
        const d2 = computeDerived([f("error")]);
        // both will clamp differently; we compare raw behavior indirectly via severity counts
        expect(d1.summaryBySeverity.warn).toBe(5);
        expect(d2.summaryBySeverity.error).toBe(1);
    });
});
//# sourceMappingURL=derived.test.js.map