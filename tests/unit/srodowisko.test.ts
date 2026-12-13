import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("środowisko projektu", () => {
  it("projekt nazywa się warsztaty-glina", () => {
    const pakiet = JSON.parse(readFileSync("package.json", "utf8"));
    expect(pakiet.name).toBe("warsztaty-glina");
  });

  it("działa na Node.js 22", () => {
    expect(process.versions.node.startsWith("22.")).toBe(true);
  });
});
