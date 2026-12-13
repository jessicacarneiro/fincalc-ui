import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const { testApiBaseUrl, testApiKey } = vi.hoisted(() => {
  const testApiBaseUrl = "http://localhost:3003";
  const testApiKey = "test-api-key-0123456789";
  process.env.NEXT_PUBLIC_API_BASE_URL = testApiBaseUrl;
  process.env.NEXT_PUBLIC_API_KEY = testApiKey;
  return { testApiBaseUrl, testApiKey };
});

import InvestmentsPage from "@/app/investments/page";

const investments = [
  {
    id: "11111111-1111-4111-8111-111111111111",
    name: "Tesouro Selic 2029",
    type: "fixed income",
    currency: "BRL",
    amountInvested: 1234.56,
    interestRate: 0.85,
    interestRatePeriod: "monthly",
    createdAt: "2026-12-07T12:00:00.000Z",
    updatedAt: "2026-12-07T12:00:00.000Z",
  },
  {
    id: "22222222-2222-4222-8222-222222222222",
    name: "S&P 500 ETF",
    type: "etf",
    currency: "USD",
    amountInvested: 500,
    interestRate: 7.5,
    interestRatePeriod: "yearly",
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

describe("Investments page", () => {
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
    render(<InvestmentsPage />);

    expect(
      screen.getByRole("heading", { level: 1, name: "Investments" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /back to calculators/i }),
    ).toHaveAttribute("href", "/");
    expect(
      screen.getByRole("link", { name: /add investment/i }),
    ).toHaveAttribute("href", "/investments-calculator");

    await screen.findByText("No investments yet");
  });

  it("fetches the investments with the API key", async () => {
    render(<InvestmentsPage />);

    await screen.findByText("No investments yet");

    expect(fetchMock).toHaveBeenCalledWith(
      `${testApiBaseUrl}/api/v1/investments`,
      expect.objectContaining({
        headers: { Authorization: `Bearer ${testApiKey}` },
        signal: expect.any(AbortSignal),
      }),
    );
  });

  it("renders every investment with formatted details", async () => {
    fetchMock.mockResolvedValue(jsonResponse(investments));
    render(<InvestmentsPage />);

    const table = await screen.findByRole("table");
    const tableQueries = within(table);

    expect(tableQueries.getByText("Tesouro Selic 2029")).toBeInTheDocument();
    expect(tableQueries.getByText("S&P 500 ETF")).toBeInTheDocument();
    expect(tableQueries.getByText("Fixed income")).toBeInTheDocument();
    expect(tableQueries.getByText("ETF")).toBeInTheDocument();
    expect(tableQueries.getByText("R$1,234.56")).toBeInTheDocument();
    expect(tableQueries.getByText("$500.00")).toBeInTheDocument();
    expect(tableQueries.getByText("0.85%")).toBeInTheDocument();
    expect(tableQueries.getByText("7.5%")).toBeInTheDocument();
    expect(tableQueries.getByText("Monthly")).toBeInTheDocument();
    expect(tableQueries.getByText("Yearly")).toBeInTheDocument();
    expect(tableQueries.getByText("Dec 7, 2026")).toBeInTheDocument();
    expect(tableQueries.getByText("Dec 6, 2026")).toBeInTheDocument();
    expect(screen.getByText("2 investments")).toBeInTheDocument();

    expect(
      screen.getByRole("columnheader", { name: "Investment" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("columnheader", { name: "Amount invested" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("columnheader", { name: "Interest rate" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("columnheader", { name: "Rate period" }),
    ).toBeInTheDocument();
  });

  it("renders a growth chart grouped by currency", async () => {
    fetchMock.mockResolvedValue(jsonResponse(investments));
    render(<InvestmentsPage />);

    await screen.findByRole("table");

    expect(screen.getByText("Projected growth")).toBeInTheDocument();
    expect(screen.getByText("10-year projection")).toBeInTheDocument();
    expect(screen.getByText("BRL")).toBeInTheDocument();
    expect(screen.getByText("USD")).toBeInTheDocument();
    expect(document.querySelectorAll('[data-slot="chart"]')).toHaveLength(2);
  });

  it("updates the projection horizon", async () => {
    fetchMock.mockResolvedValue(jsonResponse(investments));
    const user = userEvent.setup();
    render(<InvestmentsPage />);

    expect(await screen.findByText("10-year projection")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "30 years" }));

    expect(screen.getByText("30-year projection")).toBeInTheDocument();
  });

  it("uses the singular investment label for one investment", async () => {
    fetchMock.mockResolvedValue(jsonResponse([investments[0]]));
    render(<InvestmentsPage />);

    expect(await screen.findByText("1 investment")).toBeInTheDocument();
  });

  it("shows a loading state while the request is pending", () => {
    fetchMock.mockReturnValue(new Promise(() => {}));
    render(<InvestmentsPage />);

    expect(screen.getByText("Loading your investments")).toBeInTheDocument();
  });

  it("shows an empty state when there are no investments", async () => {
    render(<InvestmentsPage />);

    expect(await screen.findByText("No investments yet")).toBeInTheDocument();
    expect(screen.queryByText("Projected growth")).not.toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /add an investment/i }),
    ).toHaveAttribute("href", "/investments-calculator");
  });

  it("shows an error and retries the request", async () => {
    const consoleError = vi
      .spyOn(console, "error")
      .mockImplementation(() => {});
    fetchMock
      .mockResolvedValueOnce(jsonResponse({ error: "boom" }, 500))
      .mockResolvedValueOnce(jsonResponse(investments));
    const user = userEvent.setup();

    render(<InvestmentsPage />);

    expect(
      await screen.findByText("Could not load investments"),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Something went wrong. Please try again."),
    ).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Try again" }));

    expect(
      (await screen.findAllByText("Tesouro Selic 2029")).length,
    ).toBeGreaterThan(0);
    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(consoleError).toHaveBeenCalled();
  });
});
