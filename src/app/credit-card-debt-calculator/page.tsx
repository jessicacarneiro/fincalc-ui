import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeftIcon, CreditCardIcon, PlusIcon } from "lucide-react";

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

export const metadata: Metadata = {
  title: "Credit card debt calculator",
  description:
    "Add your credit cards and balances to plan a path to becoming debt-free.",
};

export default function CreditCardDebtCalculatorPage() {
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
            <CreditCardIcon data-icon="inline-start" />
            Debt payoff
          </Badge>

          <div className="flex flex-col gap-3">
            <h1 className="font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
              Credit card debt calculator
            </h1>
            <p className="text-base leading-7 text-muted-foreground">
              Add each credit card you want to pay off. We&apos;ll use these
              details to estimate your payoff timeline and total interest.
            </p>
          </div>
        </div>

        <form>
          <Card>
            <CardHeader>
              <CardTitle>Add a credit card</CardTitle>
              <CardDescription>
                Enter the card details and its current balance.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <FieldGroup>
                <Field>
                  <FieldLabel htmlFor="card-name">Credit card name</FieldLabel>
                  <Input
                    id="card-name"
                    name="cardName"
                    placeholder="e.g. Sapphire Preferred"
                    autoComplete="off"
                  />
                </Field>
                <Field>
                  <FieldLabel htmlFor="issuer">Issuer</FieldLabel>
                  <Input
                    id="issuer"
                    name="issuer"
                    placeholder="e.g. Chase"
                    autoComplete="off"
                  />
                </Field>
                <Field>
                  <FieldLabel htmlFor="debt-amount">Debt amount</FieldLabel>
                  <Input
                    id="debt-amount"
                    name="debtAmount"
                    type="number"
                    inputMode="decimal"
                    min="0"
                    step="0.01"
                    placeholder="0.00"
                  />
                  <FieldDescription>
                    The current balance owed on this card.
                  </FieldDescription>
                </Field>
              </FieldGroup>
            </CardContent>
            <CardFooter className="justify-end">
              <Button type="button">
                <PlusIcon data-icon="inline-start" />
                Add card
              </Button>
            </CardFooter>
          </Card>
        </form>
      </div>
    </main>
  );
}
