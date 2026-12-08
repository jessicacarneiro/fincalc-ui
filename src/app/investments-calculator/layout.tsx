import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Investments calculator",
  description:
    "Add your investments and their expected returns to project how your money could grow.",
};

export default function InvestmentsCalculatorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
