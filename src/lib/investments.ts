export type InterestRatePeriod = "monthly" | "yearly";

export type ProjectableInvestment = {
  id: string;
  amountInvested: number;
  interestRate: number;
  interestRatePeriod: InterestRatePeriod;
};

export type ProjectionRow = {
  year: number;
  [investmentId: string]: number;
};

/**
 * Projects an investment's future value using compound interest.
 *
 * `interestRate` is a percentage, so 0.85 means 0.85%. A monthly rate compounds
 * once per month, while a yearly rate compounds once per year.
 */
export function projectInvestmentValue(
  investment: ProjectableInvestment,
  years: number,
): number {
  const rate = investment.interestRate / 100;
  const periods =
    investment.interestRatePeriod === "monthly" ? years * 12 : years;

  return investment.amountInvested * Math.pow(1 + rate, periods);
}

/** Builds one row per year from year 0 through the requested horizon. */
export function buildProjectionSeries(
  investments: readonly ProjectableInvestment[],
  years: number,
): ProjectionRow[] {
  const lastYear = Math.max(0, Math.floor(years));

  return Array.from({ length: lastYear + 1 }, (_, year) => {
    const row: ProjectionRow = { year };

    for (const investment of investments) {
      row[investment.id] = projectInvestmentValue(investment, year);
    }

    return row;
  });
}

/**
 * Groups investments by currency so amounts are never plotted on a shared axis
 * across different currencies.
 */
export function groupInvestmentsByCurrency<T extends { currency: string }>(
  investments: readonly T[],
): Map<string, T[]> {
  const groups = new Map<string, T[]>();

  for (const investment of investments) {
    const currencyInvestments = groups.get(investment.currency);

    if (currencyInvestments) {
      currencyInvestments.push(investment);
    } else {
      groups.set(investment.currency, [investment]);
    }
  }

  return groups;
}

export function formatCurrency(value: number, currency: string) {
  try {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency,
    }).format(value);
  } catch {
    return `${value.toFixed(2)} ${currency}`;
  }
}

export function formatCompactCurrency(value: number, currency: string) {
  try {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency,
      notation: "compact",
      maximumFractionDigits: 1,
    }).format(value);
  } catch {
    return `${Math.round(value)} ${currency}`;
  }
}

export function formatPercent(value: number) {
  return `${new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 2,
  }).format(value)}%`;
}
