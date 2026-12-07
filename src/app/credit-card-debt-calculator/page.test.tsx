import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import CreditCardDebtCalculatorPage from "@/app/credit-card-debt-calculator/page";

describe("Credit card debt calculator page", () => {
  it("renders the page heading", () => {
    render(<CreditCardDebtCalculatorPage />);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Credit card debt calculator",
      }),
    ).toBeInTheDocument();
  });

  it("renders the card form fields", () => {
    render(<CreditCardDebtCalculatorPage />);

    expect(
      screen.getByRole("textbox", { name: "Credit card name" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("textbox", { name: "Issuer" })).toBeInTheDocument();
    expect(
      screen.getByRole("spinbutton", { name: "Debt amount" }),
    ).toBeInTheDocument();
  });

  it("renders the add button", () => {
    render(<CreditCardDebtCalculatorPage />);

    expect(
      screen.getByRole("button", { name: /add card/i }),
    ).toBeInTheDocument();
  });

  it("links back to the home page", () => {
    render(<CreditCardDebtCalculatorPage />);

    expect(
      screen.getByRole("link", { name: /back to calculators/i }),
    ).toHaveAttribute("href", "/");
  });
});
