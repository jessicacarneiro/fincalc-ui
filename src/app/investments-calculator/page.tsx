import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeftIcon, LineChartIcon, PlusIcon } from "lucide-react";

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
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

export const metadata: Metadata = {
  title: "Investments calculator",
  description:
    "Add your investments and their expected returns to project how your money could grow.",
};

const investmentTypes = [
  { value: "stocks", label: "Stocks" },
  { value: "bonds", label: "Bonds" },
  { value: "mutual-fund", label: "Mutual fund" },
  { value: "etf", label: "ETF" },
  { value: "real-estate", label: "Real estate" },
  { value: "savings", label: "High-yield savings" },
  { value: "crypto", label: "Crypto" },
  { value: "other", label: "Other" },
] as const;

export default function InvestmentsCalculatorPage() {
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

        <form>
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
                  />
                </Field>

                <Field>
                  <FieldLabel htmlFor="investment-type">
                    Investment type
                  </FieldLabel>
                  <Select items={investmentTypes} name="investmentType">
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
                    />
                    <ToggleGroup
                      defaultValue={["yearly"]}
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
            <CardFooter className="justify-end">
              <Button type="button">
                <PlusIcon data-icon="inline-start" />
                Add investment
              </Button>
            </CardFooter>
          </Card>
        </form>
      </div>
    </main>
  );
}
