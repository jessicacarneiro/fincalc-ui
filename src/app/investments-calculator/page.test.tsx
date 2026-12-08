import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import InvestmentsCalculatorPage from "@/app/investments-calculator/page";

const fetchMock = vi.fn();

beforeEach(() => {
  fetchMock.mockReset();
  fetchMock.mockResolvedValue({ ok: true });
  vi.stubGlobal("fetch", fetchMock);
});

afterEach(() => {
  vi.unstubAllGlobals();
});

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

  it("posts the investment to the API", async () => {
    const user = userEvent.setup();
    render(<InvestmentsCalculatorPage />);

    await user.type(
      screen.getByRole("textbox", { name: "Investment name" }),
      "Tesouro Selic 2029",
    );

    await user.click(screen.getByRole("combobox"));
    await user.click(
      await screen.findByRole("option", { name: "Fixed income" }),
    );

    await user.type(
      screen.getByRole("spinbutton", { name: "Amount invested" }),
      "1234.56",
    );
    await user.type(
      screen.getByRole("spinbutton", { name: "Interest rate" }),
      "0.85",
    );
    await user.click(screen.getByRole("button", { name: "Monthly" }));
    await user.click(screen.getByRole("button", { name: /add investment/i }));

    expect(fetchMock).toHaveBeenCalledWith("/api/v1/investments", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: "Tesouro Selic 2029",
        type: "fixed income",
        amountInvested: 1234.56,
        interestRate: 0.85,
        interestRatePeriod: "monthly",
      }),
    });
  });

  it("links back to the home page", () => {
    render(<InvestmentsCalculatorPage />);

    expect(
      screen.getByRole("link", { name: /back to calculators/i }),
    ).toHaveAttribute("href", "/");
  });
});
