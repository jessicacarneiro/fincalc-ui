import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const { testApiBaseUrl, testApiKey } = vi.hoisted(() => {
  const testApiBaseUrl = "http://localhost:3003";
  const testApiKey = "test-api-key-0123456789";
  process.env.NEXT_PUBLIC_API_BASE_URL = testApiBaseUrl;
  process.env.NEXT_PUBLIC_API_KEY = testApiKey;
  return { testApiBaseUrl, testApiKey };
});

import { toast } from "@/components/ui/toast";
import CreditCardDebtCalculatorPage from "@/app/credit-card-debt-calculator/page";

vi.mock("@/components/ui/toast", () => ({
  toast: {
    add: vi.fn(),
  },
}));

const fetchMock = vi.fn();

async function fillRequiredFields() {
  const user = userEvent.setup();

  await user.type(
    screen.getByRole("textbox", { name: "Credit card name" }),
    "Visa Platinum",
  );
  await user.type(
    screen.getByRole("textbox", { name: "Issuer" }),
    "Banco Teste",
  );
  await user.type(
    screen.getByRole("spinbutton", { name: "Debt amount" }),
    "1234.56",
  );

  return user;
}

describe("Credit card debt calculator page", () => {
  beforeEach(() => {
    fetchMock.mockReset();
    vi.stubGlobal("fetch", fetchMock);
    vi.mocked(toast.add).mockClear();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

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
    expect(
      screen.getByRole("spinbutton", { name: "Credit limit" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("spinbutton", { name: "APR (%)" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("spinbutton", { name: "Minimum payment" }),
    ).toBeInTheDocument();
    expect(screen.getByLabelText("Due date")).toBeInTheDocument();
    expect(screen.getByText("Optional details")).toBeInTheDocument();
  });

  it("renders the add button", () => {
    render(<CreditCardDebtCalculatorPage />);

    expect(
      screen.getByRole("button", { name: /add card/i }),
    ).toBeInTheDocument();
  });

  it("links to the credit card debts list", () => {
    render(<CreditCardDebtCalculatorPage />);

    expect(
      screen.getByRole("link", { name: /view all cards/i }),
    ).toHaveAttribute("href", "/credit-card-debts");
  });

  it("links back to the home page", () => {
    render(<CreditCardDebtCalculatorPage />);

    expect(
      screen.getByRole("link", { name: /back to calculators/i }),
    ).toHaveAttribute("href", "/");
  });

  it("posts the required fields and resets the form on success", async () => {
    fetchMock.mockResolvedValue({ ok: true } as Response);
    render(<CreditCardDebtCalculatorPage />);

    const user = await fillRequiredFields();
    await user.click(screen.getByRole("button", { name: /add card/i }));

    await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(1));

    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe(`${testApiBaseUrl}/api/v1/credit-cards-debts`);
    expect(init).toMatchObject({
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${testApiKey}`,
      },
    });
    expect(JSON.parse(init.body)).toEqual({
      name: "Visa Platinum",
      issuer: "Banco Teste",
      currentBalance: 1234.56,
    });

    expect(toast.add).toHaveBeenCalledWith(
      expect.objectContaining({
        type: "success",
        title: "Credit card added",
      }),
    );
    expect(
      screen.getByRole("textbox", { name: "Credit card name" }),
    ).toHaveValue("");
    expect(
      screen.getByRole("spinbutton", { name: "Debt amount" }),
    ).toHaveValue(null);
  });

  it("includes optional fields when they are filled in", async () => {
    fetchMock.mockResolvedValue({ ok: true } as Response);
    render(<CreditCardDebtCalculatorPage />);

    const user = await fillRequiredFields();
    await user.type(
      screen.getByRole("spinbutton", { name: "Credit limit" }),
      "5000",
    );
    await user.type(
      screen.getByRole("spinbutton", { name: "APR (%)" }),
      "24.99",
    );
    await user.type(
      screen.getByRole("spinbutton", { name: "Minimum payment" }),
      "100",
    );
    fireEvent.change(screen.getByLabelText("Due date"), {
      target: { value: "2026-12-20" },
    });

    await user.click(screen.getByRole("button", { name: /add card/i }));

    await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(1));

    const [, init] = fetchMock.mock.calls[0];
    expect(JSON.parse(init.body)).toEqual({
      name: "Visa Platinum",
      issuer: "Banco Teste",
      currentBalance: 1234.56,
      creditLimit: 5000,
      apr: 24.99,
      minimumPayment: 100,
      dueDate: "2026-12-20",
    });
  });

  it("shows an error toast when the API request fails", async () => {
    fetchMock.mockResolvedValue({ ok: false, status: 500 } as Response);
    render(<CreditCardDebtCalculatorPage />);

    const user = await fillRequiredFields();
    await user.click(screen.getByRole("button", { name: /add card/i }));

    await waitFor(() =>
      expect(toast.add).toHaveBeenCalledWith(
        expect.objectContaining({
          type: "error",
          title: "Could not add credit card",
          description: "Something went wrong. Please try again.",
        }),
      ),
    );
    expect(
      screen.getByRole("textbox", { name: "Credit card name" }),
    ).toHaveValue("Visa Platinum");
  });
});
