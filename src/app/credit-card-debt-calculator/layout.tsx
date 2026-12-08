import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Credit card debt calculator",
  description:
    "Add your credit cards and balances to plan a path to becoming debt-free.",
};

export default function CreditCardDebtCalculatorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
