"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeftIcon, LineChartIcon, ListIcon, PlusIcon } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Spinner } from "@/components/ui/spinner";
import { toast } from "@/components/ui/toast";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

const apiBaseUrl = (process.env.NEXT_PUBLIC_API_BASE_URL ?? "").replace(
  /\/$/,
  "",
);
const apiKey = process.env.NEXT_PUBLIC_API_KEY ?? "";

type InterestRatePeriod = "monthly" | "yearly";

const investmentTypes = [
  { value: "fixed income", label: "Fixed income" },
  { value: "stocks", label: "Stocks" },
  { value: "bonds", label: "Bonds" },
  { value: "mutual fund", label: "Mutual fund" },
  { value: "etf", label: "ETF" },
  { value: "real estate", label: "Real estate" },
  { value: "high-yield savings", label: "High-yield savings" },
  { value: "crypto", label: "Crypto" },
  { value: "other", label: "Other" },
] as const;

export default function InvestmentsCalculatorPage() {
  const [name, setName] = useState("");
  const [type, setType] = useState("");
  const [amountInvested, setAmountInvested] = useState("");
  const [interestRate, setInterestRate] = useState("");
  const [interestRatePeriod, setInterestRatePeriod] =
    useState<InterestRatePeriod>("monthly");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);

    const payload = {
      name: name.trim(),
      type,
      amountInvested: Number(amountInvested),
      interestRate: Number(interestRate),
      interestRatePeriod,
    };

    try {
      const response = await fetch(`${apiBaseUrl}/api/v1/investments`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(apiKey ? { Authorization: `Bearer ${apiKey}` } : {}),
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      toast.add({
        type: "success",
        title: "Investment added",
        description: `${payload.name} was added to your portfolio.`,
      });

      setName("");
      setType("");
      setAmountInvested("");
      setInterestRate("");
      setInterestRatePeriod("monthly");
    } catch (error) {
      // Keep the raw error out of the UI; log it for developers only.
      console.error("Failed to add investment", error);
      toast.add({
        type: "error",
        title: "Could not add investment",
        description: "Something went wrong. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="flex flex-1 justify-center bg-muted/30 px-6 py-16 sm:py-20">
      <div className="flex w-full max-w-2xl flex-col gap-8">
        <div className="flex flex-col gap-4">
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

          <Badge variant="secondary" className="w-fit">
            <LineChartIcon data-icon="inline-start" />
            Investment growth
          </Badge>

          <div className="flex flex-col gap-3">
            <h1 className="font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
              Investments calculator
            </h1>
            <p className="text-base leading-7 text-muted-foreground">
              Add each investment you want to track. We&apos;ll use these
              details to project how your money could grow over time.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <Card>
            <CardHeader>
              <CardTitle>Add an investment</CardTitle>
              <CardDescription>
                Enter the investment details and the return you expect.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <FieldGroup>
                <Field>
                  <FieldLabel htmlFor="investment-name">
                    Investment name
                  </FieldLabel>
                  <Input
                    id="investment-name"
                    name="investmentName"
                    placeholder="e.g. Retirement portfolio"
                    autoComplete="off"
                    required
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                  />
                </Field>

                <Field>
                  <FieldLabel htmlFor="investment-type">
                    Investment type
                  </FieldLabel>
                  <Select
                    items={investmentTypes}
                    name="investmentType"
                    required
                    value={type || null}
                    onValueChange={(value) => setType(value ?? "")}
                  >
                    <SelectTrigger id="investment-type">
                      <SelectValue placeholder="Select a type" />
                    </SelectTrigger>
                    <SelectContent>
                      {investmentTypes.map((investmentType) => (
                        <SelectItem
                          key={investmentType.value}
                          value={investmentType.value}
                        >
                          {investmentType.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </Field>

                <Field>
                  <FieldLabel htmlFor="amount-invested">
                    Amount invested
                  </FieldLabel>
                  <Input
                    id="amount-invested"
                    name="amountInvested"
                    type="number"
                    inputMode="decimal"
                    min="0"
                    step="0.01"
                    placeholder="0.00"
                    required
                    value={amountInvested}
                    onChange={(event) => setAmountInvested(event.target.value)}
                  />
                  <FieldDescription>
                    The amount you have invested today.
                  </FieldDescription>
                </Field>

                <Field>
                  <FieldLabel htmlFor="interest-rate">Interest rate</FieldLabel>
                  <div className="flex items-center gap-2">
                    <Input
                      id="interest-rate"
                      name="interestRate"
                      type="number"
                      inputMode="decimal"
                      min="0"
                      step="0.01"
                      placeholder="0.00"
                      className="flex-1"
                      required
                      value={interestRate}
                      onChange={(event) => setInterestRate(event.target.value)}
                    />
                    <ToggleGroup
                      value={[interestRatePeriod]}
                      onValueChange={(value) => {
                        const nextPeriod = value[0];

                        if (
                          nextPeriod === "monthly" ||
                          nextPeriod === "yearly"
                        ) {
                          setInterestRatePeriod(nextPeriod);
                        }
                      }}
                      variant="outline"
                      spacing={0}
                      aria-label="Interest rate period"
                    >
                      <ToggleGroupItem value="monthly">Monthly</ToggleGroupItem>
                      <ToggleGroupItem value="yearly">Yearly</ToggleGroupItem>
                    </ToggleGroup>
                  </div>
                  <FieldDescription>
                    Enter the rate as a percentage and choose whether it is
                    applied monthly or yearly.
                  </FieldDescription>
                </Field>
              </FieldGroup>
            </CardContent>
            <CardFooter className="justify-between gap-2">
              <Link
                href="/investments"
                className={buttonVariants({ variant: "outline" })}
              >
                <ListIcon data-icon="inline-start" />
                View all investments
              </Link>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? (
                  <Spinner data-icon="inline-start" />
                ) : (
                  <PlusIcon data-icon="inline-start" />
                )}
                {isSubmitting ? "Adding investment" : "Add investment"}
              </Button>
            </CardFooter>
          </Card>
        </form>
      </div>
    </main>
  );
}
