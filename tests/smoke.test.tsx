import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { cn } from "@/lib/utils";

describe("foundation utilities", () => {
  it("merges conditional Tailwind class names cleanly", () => {
    expect(cn("px-4 py-2", false && "hidden", "px-6")).toBe("py-2 px-6");
  });

  it("uses overflow-x: clip on body so sticky ProfileCard is not broken", () => {
    const css = fs.readFileSync(
      path.resolve(process.cwd(), "src/app/globals.css"),
      "utf8"
    );
    expect(css).toMatch(/overflow-x:\s*clip;/);
    expect(css).not.toMatch(/overflow-x:\s*hidden;/);
  });
});
