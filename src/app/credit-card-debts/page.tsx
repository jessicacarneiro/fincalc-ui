"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeftIcon,
  CreditCardIcon,
  PlusIcon,
  TriangleAlertIcon,
} from "lucide-react";

import { Alert, AlertAction, AlertDescription, AlertTitle } from "@/components/ui/alert";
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

type CreditCardDebt = {
  id: string;
  name: string;
  issuer: string;
  currency: string;
  currentBalance: number;
  creditLimit: number | null;
  apr: number | null;
  minimumPayment: number | null;
  dueDate: string | null;
  createdAt: string;
  updatedAt: string;
};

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

function formatDueDate(value: string) {
  const [year, month, day] = value.split("-").map(Number);

  if (!year || !month || !day) {
    return value;
  }

  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(year, month - 1, day)));
}

const emptyValue = "—";

export default function CreditCardDebtsPage() {
  const [debts, setDebts] = useState<CreditCardDebt[] | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadToken, setReloadToken] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function loadDebts() {
      setIsLoading(true);
      setError(null);

      try {
        const response = await fetch(
          `${apiBaseUrl}/api/v1/credit-cards-debts`,
          {
            headers: {
              ...(apiKey ? { Authorization: `Bearer ${apiKey}` } : {}),
            },
            signal: controller.signal,
          },
        );

        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }

        const data: unknown = await response.json();

        if (!Array.isArray(data)) {
          throw new Error("Unexpected response shape");
        }

        setDebts(data as CreditCardDebt[]);
      } catch (loadError) {
        if (controller.signal.aborted) {
          return;
        }

        // Keep the raw error out of the UI; log it for developers only.
        console.error("Failed to load credit card debts", loadError);
        setError("Something went wrong. Please try again.");
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    loadDebts();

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
              href="/credit-card-debt-calculator"
              className={buttonVariants({ size: "sm" })}
            >
              <PlusIcon data-icon="inline-start" />
              Add a card
            </Link>
          </div>

          <Badge variant="secondary" className="w-fit">
            <CreditCardIcon data-icon="inline-start" />
            Debt overview
          </Badge>

          <div className="flex flex-col gap-3">
            <h1 className="font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
              Credit card debts
            </h1>
            <p className="text-base leading-7 text-muted-foreground">
              Every card you&apos;ve added, with its balance, limit, and payment
              terms.
            </p>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>All credit cards</CardTitle>
            <CardDescription>
              Balances, limits, and payment terms for every card you&apos;ve
              added.
            </CardDescription>
            {debts && !isLoading && !error ? (
              <CardAction>
                <Badge variant="secondary">
                  {debts.length} {debts.length === 1 ? "card" : "cards"}
                </Badge>
              </CardAction>
            ) : null}
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="flex flex-col gap-2" aria-busy="true">
                <span className="sr-only">Loading your credit cards</span>
                {Array.from({ length: 4 }, (_, index) => (
                  <Skeleton key={index} className="h-9 w-full" />
                ))}
              </div>
            ) : error ? (
              <Alert variant="destructive">
                <TriangleAlertIcon />
                <AlertTitle>Could not load credit cards</AlertTitle>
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
            ) : !debts ? null : debts.length === 0 ? (
              <Empty className="border">
                <EmptyHeader>
                  <EmptyMedia variant="icon">
                    <CreditCardIcon />
                  </EmptyMedia>
                  <EmptyTitle>No credit cards yet</EmptyTitle>
                  <EmptyDescription>
                    Add your first card to start planning your debt payoff.
                  </EmptyDescription>
                </EmptyHeader>
                <EmptyContent>
                  <Link
                    href="/credit-card-debt-calculator"
                    className={buttonVariants()}
                  >
                    <PlusIcon data-icon="inline-start" />
                    Add a credit card
                  </Link>
                </EmptyContent>
              </Empty>
            ) : (
              <Table>
                <TableCaption className="sr-only">
                  All credit card debts
                </TableCaption>
                <TableHeader>
                  <TableRow>
                    <TableHead>Card</TableHead>
                    <TableHead>Issuer</TableHead>
                    <TableHead className="text-right">Balance</TableHead>
                    <TableHead className="text-right">Credit limit</TableHead>
                    <TableHead className="text-right">APR</TableHead>
                    <TableHead className="text-right">
                      Minimum payment
                    </TableHead>
                    <TableHead>Due date</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {debts.map((debt) => (
                    <TableRow key={debt.id}>
                      <TableCell className="font-medium">
                        {debt.name}
                      </TableCell>
                      <TableCell>{debt.issuer}</TableCell>
                      <TableCell className="text-right">
                        {formatCurrency(debt.currentBalance, debt.currency)}
                      </TableCell>
                      <TableCell className="text-right">
                        {debt.creditLimit === null
                          ? emptyValue
                          : formatCurrency(debt.creditLimit, debt.currency)}
                      </TableCell>
                      <TableCell className="text-right">
                        {debt.apr === null
                          ? emptyValue
                          : formatPercent(debt.apr)}
                      </TableCell>
                      <TableCell className="text-right">
                        {debt.minimumPayment === null
                          ? emptyValue
                          : formatCurrency(
                              debt.minimumPayment,
                              debt.currency,
                            )}
                      </TableCell>
                      <TableCell>
                        {debt.dueDate === null
                          ? emptyValue
                          : formatDueDate(debt.dueDate)}
                      </TableCell>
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
