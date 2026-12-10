import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const { testApiBaseUrl, testApiKey } = vi.hoisted(() => {
  const testApiBaseUrl = "http://localhost:3003";
  const testApiKey = "test-api-key-0123456789";
  process.env.NEXT_PUBLIC_API_BASE_URL = testApiBaseUrl;
  process.env.NEXT_PUBLIC_API_KEY = testApiKey;
  return { testApiBaseUrl, testApiKey };
});

import CreditCardDebtsPage from "@/app/credit-card-debts/page";

const debts = [
  {
    id: "11111111-1111-4111-8111-111111111111",
    name: "Visa Platinum",
    issuer: "Banco Teste",
    currency: "BRL",
    currentBalance: 1234.56,
    creditLimit: 5000,
    apr: 24.99,
    minimumPayment: 100,
    dueDate: "2026-12-20",
    createdAt: "2026-12-07T12:00:00.000Z",
    updatedAt: "2026-12-07T12:00:00.000Z",
  },
  {
    id: "22222222-2222-4222-8222-222222222222",
    name: "Mastercard Gold",
    issuer: "Banco Dois",
    currency: "BRL",
    currentBalance: 250,
    creditLimit: null,
    apr: null,
    minimumPayment: null,
    dueDate: null,
    createdAt: "2026-12-06T12:00:00.000Z",
    updatedAt: "2026-12-06T12:00:00.000Z",
  },
];

const fetchMock = vi.fn();

function jsonResponse(body: unknown, status = 200) {
  return {
    ok: status >= 200 && status < 300,
    status,
    json: async () => body,
  } as Response;
}

describe("Credit card debts page", () => {
  beforeEach(() => {
    fetchMock.mockReset();
    fetchMock.mockResolvedValue(jsonResponse([]));
    vi.stubGlobal("fetch", fetchMock);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("renders the page heading and navigation", async () => {
    render(<CreditCardDebtsPage />);

    expect(
      screen.getByRole("heading", { level: 1, name: "Credit card debts" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /back to calculators/i }),
    ).toHaveAttribute("href", "/");
    expect(
      screen.getByRole("link", { name: /add a card/i }),
    ).toHaveAttribute("href", "/credit-card-debt-calculator");

    await screen.findByText("No credit cards yet");
  });

  it("fetches the debts with the API key", async () => {
    render(<CreditCardDebtsPage />);

    await screen.findByText("No credit cards yet");

    expect(fetchMock).toHaveBeenCalledWith(
      `${testApiBaseUrl}/api/v1/credit-cards-debts`,
      expect.objectContaining({
        headers: { Authorization: `Bearer ${testApiKey}` },
        signal: expect.any(AbortSignal),
      }),
    );
  });

  it("renders every debt with formatted details", async () => {
    fetchMock.mockResolvedValue(jsonResponse(debts));
    render(<CreditCardDebtsPage />);

    expect(await screen.findByText("Visa Platinum")).toBeInTheDocument();
    expect(screen.getByText("Mastercard Gold")).toBeInTheDocument();
    expect(screen.getByText("Banco Teste")).toBeInTheDocument();
    expect(screen.getByText("R$1,234.56")).toBeInTheDocument();
    expect(screen.getByText("R$5,000.00")).toBeInTheDocument();
    expect(screen.getByText("24.99%")).toBeInTheDocument();
    expect(screen.getByText("Dec 20, 2026")).toBeInTheDocument();
    expect(screen.getByText("2 cards")).toBeInTheDocument();

    expect(
      screen.getByRole("columnheader", { name: "Card" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("columnheader", { name: "Minimum payment" }),
    ).toBeInTheDocument();
    expect(screen.getAllByText("—")).toHaveLength(4);
  });

  it("uses the singular card label for one debt", async () => {
    fetchMock.mockResolvedValue(jsonResponse([debts[0]]));
    render(<CreditCardDebtsPage />);

    expect(await screen.findByText("1 card")).toBeInTheDocument();
  });

  it("shows a loading state while the request is pending", () => {
    fetchMock.mockReturnValue(new Promise(() => {}));
    render(<CreditCardDebtsPage />);

    expect(screen.getByText("Loading your credit cards")).toBeInTheDocument();
  });

  it("shows an empty state when there are no debts", async () => {
    render(<CreditCardDebtsPage />);

    expect(await screen.findByText("No credit cards yet")).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /add a credit card/i }),
    ).toHaveAttribute("href", "/credit-card-debt-calculator");
  });

  it("shows an error and retries the request", async () => {
    const consoleError = vi
      .spyOn(console, "error")
      .mockImplementation(() => {});
    fetchMock
      .mockResolvedValueOnce(jsonResponse({ error: "boom" }, 500))
      .mockResolvedValueOnce(jsonResponse(debts));
    const user = userEvent.setup();

    render(<CreditCardDebtsPage />);

    expect(
      await screen.findByText("Could not load credit cards"),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Something went wrong. Please try again."),
    ).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Try again" }));

    expect(await screen.findByText("Visa Platinum")).toBeInTheDocument();
    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(consoleError).toHaveBeenCalled();
  });
});
