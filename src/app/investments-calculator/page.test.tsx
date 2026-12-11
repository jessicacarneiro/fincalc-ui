import { render, screen, waitFor } from "@testing-library/react";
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
import InvestmentsCalculatorPage from "@/app/investments-calculator/page";

vi.mock("@/components/ui/toast", () => ({
  toast: {
    add: vi.fn(),
  },
}));

const fetchMock = vi.fn();

async function fillRequiredFields() {
  const user = userEvent.setup();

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

  return user;
}

describe("Investments calculator page", () => {
  beforeEach(() => {
    fetchMock.mockReset();
    vi.stubGlobal("fetch", fetchMock);
    vi.mocked(toast.add).mockClear();
    vi.spyOn(console, "error").mockImplementation(() => {});
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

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

  it("links to the investments list", () => {
    render(<InvestmentsCalculatorPage />);

    expect(
      screen.getByRole("link", { name: /view all investments/i }),
    ).toHaveAttribute("href", "/investments");
  });

  it("links back to the home page", () => {
    render(<InvestmentsCalculatorPage />);

    expect(
      screen.getByRole("link", { name: /back to calculators/i }),
    ).toHaveAttribute("href", "/");
  });

  it("posts the investment to the API and resets the form on success", async () => {
    fetchMock.mockResolvedValue({ ok: true } as Response);
    render(<InvestmentsCalculatorPage />);

    const user = await fillRequiredFields();
    await user.click(screen.getByRole("button", { name: /add investment/i }));

    await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(1));

    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe(`${testApiBaseUrl}/api/v1/investments`);
    expect(init).toMatchObject({
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${testApiKey}`,
      },
    });
    expect(JSON.parse(init.body)).toEqual({
      name: "Tesouro Selic 2029",
      type: "fixed income",
      amountInvested: 1234.56,
      interestRate: 0.85,
      interestRatePeriod: "monthly",
    });

    expect(toast.add).toHaveBeenCalledWith(
      expect.objectContaining({
        type: "success",
        title: "Investment added",
      }),
    );
    expect(
      screen.getByRole("textbox", { name: "Investment name" }),
    ).toHaveValue("");
    expect(
      screen.getByRole("spinbutton", { name: "Amount invested" }),
    ).toHaveValue(null);
    expect(
      screen.getByRole("spinbutton", { name: "Interest rate" }),
    ).toHaveValue(null);
    expect(screen.getByText("Select a type")).toBeInTheDocument();
  });

  it("sends a yearly interest rate period when selected", async () => {
    fetchMock.mockResolvedValue({ ok: true } as Response);
    render(<InvestmentsCalculatorPage />);

    const user = await fillRequiredFields();
    await user.click(screen.getByRole("button", { name: "Yearly" }));
    await user.click(screen.getByRole("button", { name: /add investment/i }));

    await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(1));

    const [, init] = fetchMock.mock.calls[0];
    expect(JSON.parse(init.body)).toEqual(
      expect.objectContaining({ interestRatePeriod: "yearly" }),
    );
  });

  it("shows an error toast when the API request fails", async () => {
    fetchMock.mockResolvedValue({ ok: false, status: 500 } as Response);
    render(<InvestmentsCalculatorPage />);

    const user = await fillRequiredFields();
    await user.click(screen.getByRole("button", { name: /add investment/i }));

    await waitFor(() =>
      expect(toast.add).toHaveBeenCalledWith(
        expect.objectContaining({
          type: "error",
          title: "Could not add investment",
          description: "Something went wrong. Please try again.",
        }),
      ),
    );
    expect(
      screen.getByRole("textbox", { name: "Investment name" }),
    ).toHaveValue("Tesouro Selic 2029");
  });
});
