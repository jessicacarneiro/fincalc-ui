"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeftIcon,
  LineChartIcon,
  PlusIcon,
  TriangleAlertIcon,
} from "lucide-react";

import {
  Alert,
  AlertAction,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const apiBaseUrl = (process.env.NEXT_PUBLIC_API_BASE_URL ?? "").replace(
  /\/$/,
  "",
);
const apiKey = process.env.NEXT_PUBLIC_API_KEY ?? "";

type Investment = {
  id: string;
  name: string;
  type: string;
  currency: string;
  amountInvested: number;
  interestRate: number;
  interestRatePeriod: "monthly" | "yearly";
  createdAt: string;
  updatedAt: string;
};

const investmentTypeLabels: Record<string, string> = {
  "fixed income": "Fixed income",
  stocks: "Stocks",
  bonds: "Bonds",
  "mutual fund": "Mutual fund",
  etf: "ETF",
  "real estate": "Real estate",
  "high-yield savings": "High-yield savings",
  crypto: "Crypto",
  other: "Other",
};

function formatType(type: string) {
  return investmentTypeLabels[type] ?? type;
}

function formatCurrency(value: number, currency: string) {
  try {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency,
    }).format(value);
  } catch {
    return `${value.toFixed(2)} ${currency}`;
  }
}

function formatPercent(value: number) {
  return `${new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 2,
  }).format(value)}%`;
}

function formatRatePeriod(period: Investment["interestRatePeriod"]) {
  return period === "monthly" ? "Monthly" : "Yearly";
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
    timeZone: "UTC",
  }).format(new Date(value));
}

export default function InvestmentsPage() {
  const [investments, setInvestments] = useState<Investment[] | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadToken, setReloadToken] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function loadInvestments() {
      setIsLoading(true);
      setError(null);

      try {
        const response = await fetch(`${apiBaseUrl}/api/v1/investments`, {
          headers: {
            ...(apiKey ? { Authorization: `Bearer ${apiKey}` } : {}),
          },
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }

        const data: unknown = await response.json();

        if (!Array.isArray(data)) {
          throw new Error("Unexpected response shape");
        }

        setInvestments(data as Investment[]);
      } catch (loadError) {
        if (controller.signal.aborted) {
          return;
        }

        // Keep the raw error out of the UI; log it for developers only.
        console.error("Failed to load investments", loadError);
        setError("Something went wrong. Please try again.");
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    loadInvestments();

    return () => {
      controller.abort();
    };
  }, [reloadToken]);

  return (
    <main className="flex flex-1 justify-center bg-muted/30 px-6 py-16 sm:py-20">
      <div className="flex w-full max-w-5xl flex-col gap-8">
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/"
              className={buttonVariants({
                variant: "ghost",
                size: "sm",
                className: "w-fit",
              })}
            >
              <ArrowLeftIcon data-icon="inline-start" />
              Back to calculators
            </Link>
            <Link
              href="/investments-calculator"
              className={buttonVariants({ size: "sm" })}
            >
              <PlusIcon data-icon="inline-start" />
              Add investment
            </Link>
          </div>

          <Badge variant="secondary" className="w-fit">
            <LineChartIcon data-icon="inline-start" />
            Investment overview
          </Badge>

          <div className="flex flex-col gap-3">
            <h1 className="font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
              Investments
            </h1>
            <p className="text-base leading-7 text-muted-foreground">
              Every investment you&apos;ve added, with its amount, rate, and
              return period.
            </p>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>All investments</CardTitle>
            <CardDescription>
              Amounts, rates, and terms for every investment you&apos;ve added.
            </CardDescription>
            {investments && !isLoading && !error ? (
              <CardAction>
                <Badge variant="secondary">
                  {investments.length}{" "}
                  {investments.length === 1 ? "investment" : "investments"}
                </Badge>
              </CardAction>
            ) : null}
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="flex flex-col gap-2" aria-busy="true">
                <span className="sr-only">Loading your investments</span>
                {Array.from({ length: 4 }, (_, index) => (
                  <Skeleton key={index} className="h-9 w-full" />
                ))}
              </div>
            ) : error ? (
              <Alert variant="destructive">
                <TriangleAlertIcon />
                <AlertTitle>Could not load investments</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
                <AlertAction>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setReloadToken((token) => token + 1)}
                  >
                    Try again
                  </Button>
                </AlertAction>
              </Alert>
            ) : !investments ? null : investments.length === 0 ? (
              <Empty className="border">
                <EmptyHeader>
                  <EmptyMedia variant="icon">
                    <LineChartIcon />
                  </EmptyMedia>
                  <EmptyTitle>No investments yet</EmptyTitle>
                  <EmptyDescription>
                    Add your first investment to start projecting your growth.
                  </EmptyDescription>
                </EmptyHeader>
                <EmptyContent>
                  <Link
                    href="/investments-calculator"
                    className={buttonVariants()}
                  >
                    <PlusIcon data-icon="inline-start" />
                    Add an investment
                  </Link>
                </EmptyContent>
              </Empty>
            ) : (
              <Table>
                <TableCaption className="sr-only">
                  All saved investments
                </TableCaption>
                <TableHeader>
                  <TableRow>
                    <TableHead>Investment</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead className="text-right">
                      Amount invested
                    </TableHead>
                    <TableHead className="text-right">Interest rate</TableHead>
                    <TableHead>Rate period</TableHead>
                    <TableHead>Added</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {investments.map((investment) => (
                    <TableRow key={investment.id}>
                      <TableCell className="font-medium">
                        {investment.name}
                      </TableCell>
                      <TableCell>{formatType(investment.type)}</TableCell>
                      <TableCell className="text-right">
                        {formatCurrency(
                          investment.amountInvested,
                          investment.currency,
                        )}
                      </TableCell>
                      <TableCell className="text-right">
                        {formatPercent(investment.interestRate)}
                      </TableCell>
                      <TableCell>
                        {formatRatePeriod(investment.interestRatePeriod)}
                      </TableCell>
                      <TableCell>{formatDate(investment.createdAt)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
