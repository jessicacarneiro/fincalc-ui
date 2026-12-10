"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeftIcon, CreditCardIcon, ListIcon, PlusIcon } from "lucide-react";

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
  FieldSeparator,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { toast } from "@/components/ui/toast";

const apiBaseUrl = (process.env.NEXT_PUBLIC_API_BASE_URL ?? "").replace(
  /\/$/,
  "",
);
const apiKey = process.env.NEXT_PUBLIC_API_KEY ?? "";

type CreditCardDebtPayload = {
  name: string;
  issuer: string;
  currentBalance: number;
  creditLimit?: number;
  apr?: number;
  minimumPayment?: number;
  dueDate?: string;
};

function toOptionalNumber(value: string) {
  return value.trim() === "" ? undefined : Number(value);
}

export default function CreditCardDebtCalculatorPage() {
  const [name, setName] = useState("");
  const [issuer, setIssuer] = useState("");
  const [currentBalance, setCurrentBalance] = useState("");
  const [creditLimit, setCreditLimit] = useState("");
  const [apr, setApr] = useState("");
  const [minimumPayment, setMinimumPayment] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);

    const payload: CreditCardDebtPayload = {
      name: name.trim(),
      issuer: issuer.trim(),
      currentBalance: Number(currentBalance),
      creditLimit: toOptionalNumber(creditLimit),
      apr: toOptionalNumber(apr),
      minimumPayment: toOptionalNumber(minimumPayment),
      dueDate: dueDate || undefined,
    };

    try {
      const response = await fetch(`${apiBaseUrl}/api/v1/credit-cards-debts`, {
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
        title: "Credit card added",
        description: `${payload.name} was added to your debt payoff plan.`,
      });

      setName("");
      setIssuer("");
      setCurrentBalance("");
      setCreditLimit("");
      setApr("");
      setMinimumPayment("");
      setDueDate("");
    } catch (error) {
      // Keep the raw error out of the UI; log it for developers only.
      console.error("Failed to add credit card", error);
      toast.add({
        type: "error",
        title: "Could not add credit card",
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

        <form onSubmit={handleSubmit}>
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
                    required
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                  />
                </Field>
                <Field>
                  <FieldLabel htmlFor="issuer">Issuer</FieldLabel>
                  <Input
                    id="issuer"
                    name="issuer"
                    placeholder="e.g. Chase"
                    autoComplete="off"
                    required
                    value={issuer}
                    onChange={(event) => setIssuer(event.target.value)}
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
                    required
                    value={currentBalance}
                    onChange={(event) => setCurrentBalance(event.target.value)}
                  />
                  <FieldDescription>
                    The current balance owed on this card.
                  </FieldDescription>
                </Field>

                <FieldSeparator>Optional details</FieldSeparator>

                <Field>
                  <FieldLabel htmlFor="credit-limit">Credit limit</FieldLabel>
                  <Input
                    id="credit-limit"
                    name="creditLimit"
                    type="number"
                    inputMode="decimal"
                    min="0"
                    step="0.01"
                    placeholder="0.00"
                    value={creditLimit}
                    onChange={(event) => setCreditLimit(event.target.value)}
                  />
                </Field>
                <Field>
                  <FieldLabel htmlFor="apr">APR (%)</FieldLabel>
                  <Input
                    id="apr"
                    name="apr"
                    type="number"
                    inputMode="decimal"
                    min="0"
                    step="0.01"
                    placeholder="e.g. 24.99"
                    value={apr}
                    onChange={(event) => setApr(event.target.value)}
                  />
                  <FieldDescription>
                    The annual percentage rate applied to the balance.
                  </FieldDescription>
                </Field>
                <Field>
                  <FieldLabel htmlFor="minimum-payment">
                    Minimum payment
                  </FieldLabel>
                  <Input
                    id="minimum-payment"
                    name="minimumPayment"
                    type="number"
                    inputMode="decimal"
                    min="0"
                    step="0.01"
                    placeholder="0.00"
                    value={minimumPayment}
                    onChange={(event) => setMinimumPayment(event.target.value)}
                  />
                </Field>
                <Field>
                  <FieldLabel htmlFor="due-date">Due date</FieldLabel>
                  <Input
                    id="due-date"
                    name="dueDate"
                    type="date"
                    value={dueDate}
                    onChange={(event) => setDueDate(event.target.value)}
                  />
                </Field>
              </FieldGroup>
            </CardContent>
            <CardFooter className="justify-between gap-2">
              <Link
                href="/credit-card-debts"
                className={buttonVariants({ variant: "outline" })}
              >
                <ListIcon data-icon="inline-start" />
                View all cards
              </Link>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? (
                  <Spinner data-icon="inline-start" />
                ) : (
                  <PlusIcon data-icon="inline-start" />
                )}
                {isSubmitting ? "Adding card" : "Add card"}
              </Button>
            </CardFooter>
          </Card>
        </form>
      </div>
    </main>
  );
}
