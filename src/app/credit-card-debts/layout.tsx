import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Credit card debts",
  description:
    "See every credit card debt you have added, with balances, limits, and payment terms.",
};

export default function CreditCardDebtsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
