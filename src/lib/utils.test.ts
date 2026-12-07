import { describe, expect, it } from "vitest";

import { cn } from "@/lib/utils";

describe("cn", () => {
  it("joins multiple class names", () => {
    expect(cn("flex", "items-center", "gap-2")).toBe("flex items-center gap-2");
  });

  it("lets the last conflicting Tailwind utility win", () => {
    expect(cn("px-2", "px-4")).toBe("px-4");
    expect(cn("text-sm text-muted-foreground", "text-base")).toBe(
      "text-muted-foreground text-base",
    );
  });

  it("ignores falsy values", () => {
    expect(cn("flex", undefined, null, false, "", "gap-2")).toBe("flex gap-2");
  });

  it("supports object and array syntax", () => {
    expect(cn("text-sm", { "font-semibold": true, hidden: false })).toBe(
      "text-sm font-semibold",
    );
    expect(cn(["rounded-lg", ["border"]])).toBe("rounded-lg border");
  });
});
