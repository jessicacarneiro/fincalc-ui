import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Investments",
  description:
    "Every investment you've saved, with its amount, rate, and return period.",
};

export default function InvestmentsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
