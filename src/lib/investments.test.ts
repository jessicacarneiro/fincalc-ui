import { describe, expect, it } from "vitest";

import {
  buildProjectionSeries,
  formatCompactCurrency,
  formatCurrency,
  formatPercent,
  groupInvestmentsByCurrency,
  projectInvestmentValue,
  type ProjectableInvestment,
} from "@/lib/investments";

const yearlyInvestment: ProjectableInvestment = {
  id: "yearly-investment",
  amountInvested: 1000,
  interestRate: 10,
  interestRatePeriod: "yearly",
};

const monthlyInvestment: ProjectableInvestment = {
  id: "monthly-investment",
  amountInvested: 1000,
  interestRate: 1,
  interestRatePeriod: "monthly",
};

describe("projectInvestmentValue", () => {
  it("compounds a yearly rate once per year", () => {
    expect(projectInvestmentValue(yearlyInvestment, 2)).toBeCloseTo(1210);
  });

  it("compounds a monthly rate twelve times per year", () => {
    expect(projectInvestmentValue(monthlyInvestment, 1)).toBeCloseTo(
      1000 * Math.pow(1.01, 12),
    );
  });

  it("returns the principal when the rate is zero", () => {
    expect(
      projectInvestmentValue(
        { ...yearlyInvestment, interestRate: 0 },
        10,
      ),
    ).toBe(1000);
  });

  it("returns the principal at year zero", () => {
    expect(projectInvestmentValue(monthlyInvestment, 0)).toBe(1000);
  });
});

describe("buildProjectionSeries", () => {
  it("builds one row per year including the starting value", () => {
    const series = buildProjectionSeries(
      [yearlyInvestment, monthlyInvestment],
      2,
    );

    expect(series).toHaveLength(3);
    expect(series[0]).toEqual({
      year: 0,
      "yearly-investment": 1000,
      "monthly-investment": 1000,
    });
    expect(series[2].year).toBe(2);
    expect(series[2]["yearly-investment"]).toBeCloseTo(1210);
    expect(series[2]["monthly-investment"]).toBeCloseTo(
      1000 * Math.pow(1.01, 24),
    );
  });

  it("floors the horizon and never returns less than one row", () => {
    expect(buildProjectionSeries([yearlyInvestment], 2.9)).toHaveLength(3);
    expect(buildProjectionSeries([yearlyInvestment], -5)).toEqual([
      { year: 0, "yearly-investment": 1000 },
    ]);
  });
});

describe("groupInvestmentsByCurrency", () => {
  it("groups investments by currency without mixing them", () => {
    const groups = groupInvestmentsByCurrency([
      { id: "a", currency: "BRL" },
      { id: "b", currency: "USD" },
      { id: "c", currency: "BRL" },
    ]);

    expect(groups.size).toBe(2);
    expect(groups.get("BRL")?.map((investment) => investment.id)).toEqual([
      "a",
      "c",
    ]);
    expect(groups.get("USD")?.map((investment) => investment.id)).toEqual([
      "b",
    ]);
  });
});

describe("formatters", () => {
  it("formats currency values", () => {
    expect(formatCurrency(1234.56, "BRL")).toBe("R$1,234.56");
    expect(formatCurrency(500, "USD")).toBe("$500.00");
  });

  it("falls back when the currency code is invalid", () => {
    expect(formatCurrency(10, "NOT-A-CURRENCY")).toBe("10.00 NOT-A-CURRENCY");
  });

  it("formats compact currency values", () => {
    // ICU renders integer compact values as "$1K" or "$1.0K" depending on the
    // Node version, so accept both while keeping the compact shape strict.
    expect(formatCompactCurrency(1000, "USD")).toMatch(/^\$1(?:\.0)?K$/);
    expect(formatCompactCurrency(1500, "USD")).toBe("$1.5K");
  });

  it("formats percentages", () => {
    expect(formatPercent(0.85)).toBe("0.85%");
    expect(formatPercent(7.5)).toBe("7.5%");
  });
});
