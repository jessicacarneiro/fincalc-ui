import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import InvestmentsCalculatorPage from "@/app/investments-calculator/page";

describe("Investments calculator page", () => {
  it("renders the page heading", () => {
    render(<InvestmentsCalculatorPage />);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Investments calculator",
      }),
    ).toBeInTheDocument();
  });

  it("renders the investment form fields", () => {
    render(<InvestmentsCalculatorPage />);

    expect(
      screen.getByRole("textbox", { name: "Investment name" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Select a type")).toBeInTheDocument();
    expect(
      screen.getByRole("spinbutton", { name: "Amount invested" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("spinbutton", { name: "Interest rate" }),
    ).toBeInTheDocument();
  });

  it("renders monthly and yearly interest rate options", () => {
    render(<InvestmentsCalculatorPage />);

    expect(
      screen.getByRole("button", { name: "Monthly" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Yearly" })).toBeInTheDocument();
  });

  it("renders the add button", () => {
    render(<InvestmentsCalculatorPage />);

    expect(
      screen.getByRole("button", { name: /add investment/i }),
    ).toBeInTheDocument();
  });

  it("links back to the home page", () => {
    render(<InvestmentsCalculatorPage />);

    expect(
      screen.getByRole("link", { name: /back to calculators/i }),
    ).toHaveAttribute("href", "/");
  });
});
