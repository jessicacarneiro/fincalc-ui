import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import Home from "@/app/page";

describe("Home page", () => {
  it("renders the landing hero", () => {
    render(<Home />);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Make smarter money decisions with FinCalc",
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Financial planning made clear"),
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        /Simple calculators that help you understand your debt and plan your investments/i,
      ),
    ).toBeInTheDocument();
  });

  it("shows both calculator features", () => {
    render(<Home />);

    expect(screen.getByText("Credit card debt calculator")).toBeInTheDocument();
    expect(screen.getByText("Investments calculator")).toBeInTheDocument();
    expect(screen.getByText("Payoff timeline")).toBeInTheDocument();
    expect(screen.getByText("Compound growth")).toBeInTheDocument();
  });

  it("links to both calculator pages", () => {
    render(<Home />);

    expect(
      screen.getByRole("link", { name: /calculate debt payoff/i }),
    ).toHaveAttribute("href", "/credit-card-debt-calculator");
    expect(
      screen.getByRole("link", { name: /estimate investment growth/i }),
    ).toHaveAttribute("href", "/investments-calculator");
    expect(
      screen.getByRole("link", { name: /plan debt payoff/i }),
    ).toHaveAttribute("href", "/credit-card-debt-calculator");
    expect(
      screen.getByRole("link", { name: /project growth/i }),
    ).toHaveAttribute("href", "/investments-calculator");
    expect(
      screen.getByRole("link", { name: /view all investments/i }),
    ).toHaveAttribute("href", "/investments");
  });

  it("links to the credit card debts list", () => {
    render(<Home />);

    expect(
      screen.getByRole("link", { name: /view all credit card debts/i }),
    ).toHaveAttribute("href", "/credit-card-debts");
  });
});
