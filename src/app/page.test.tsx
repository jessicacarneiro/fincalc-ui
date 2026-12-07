import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import Home from "@/app/page";

describe("Home page", () => {
  it("renders the hero content", () => {
    render(<Home />);

    expect(
      screen.getByRole("heading", { level: 1, name: "FinCalc" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Scaffold ready")).toBeInTheDocument();
    expect(screen.getByText(/Tailwind CSS, and shadcn\/ui/)).toBeInTheDocument();
  });

  it("lists the configured stack", () => {
    render(<Home />);

    expect(screen.getByText("Next.js 16 · App Router")).toBeInTheDocument();
    expect(screen.getByText("Tailwind CSS v4")).toBeInTheDocument();
    expect(screen.getByText("shadcn/ui · Base UI · Nova")).toBeInTheDocument();
    expect(screen.getByText("Lucide")).toBeInTheDocument();
  });

  it("links to the shadcn/ui documentation", () => {
    render(<Home />);

    expect(
      screen.getByRole("link", { name: /browse components/i }),
    ).toHaveAttribute("href", "https://ui.shadcn.com/docs/components");
    expect(screen.getByRole("link", { name: "shadcn CLI" })).toHaveAttribute(
      "href",
      "https://ui.shadcn.com/docs/cli",
    );
  });
});
