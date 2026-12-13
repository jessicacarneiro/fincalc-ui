import {
  ArrowRightIcon,
  CalculatorIcon,
  CreditCardIcon,
  LineChartIcon,
  PiggyBankIcon,
  WalletIcon,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item";
import { Separator } from "@/components/ui/separator";

const features = [
  {
    title: "Credit card debt calculator",
    description:
      "See how long it could take to pay off your balance and how much interest you may pay along the way.",
    href: "/credit-card-debt-calculator",
    icon: CreditCardIcon,
    cta: "Plan debt payoff",
    secondary: {
      title: "View all credit card debts",
      href: "/credit-card-debts",
    },
    points: [
      {
        title: "Payoff timeline",
        description: "Estimate how many months it will take to become debt-free.",
        icon: WalletIcon,
      },
      {
        title: "Interest impact",
        description: "Understand how your monthly payment changes total interest.",
        icon: CalculatorIcon,
      },
    ],
  },
  {
    title: "Investments calculator",
    description:
      "Project how your money could grow over time with regular contributions and compound returns.",
    href: "/investments-calculator",
    icon: LineChartIcon,
    cta: "Project growth",
    secondary: {
      title: "View all investments",
      href: "/investments",
    },
    points: [
      {
        title: "Compound growth",
        description: "See how returns can build on top of your balance over time.",
        icon: PiggyBankIcon,
      },
      {
        title: "Contribution planning",
        description: "Compare how ongoing contributions affect your future value.",
        icon: CalculatorIcon,
      },
    ],
  },
] as const;

export default function Home() {
  return (
    <main className="flex flex-1 justify-center bg-muted/30 px-6 py-16 sm:py-20">
      <div className="flex w-full max-w-5xl flex-col gap-10">
        <div className="flex max-w-2xl flex-col gap-4">
          <Badge variant="secondary" className="w-fit">
            <CalculatorIcon data-icon="inline-start" />
            Financial planning made clear
          </Badge>
          <div className="flex flex-col gap-3">
            <h1 className="font-heading text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
              Make smarter money decisions with FinCalc
            </h1>
            <p className="text-base leading-7 text-muted-foreground sm:text-lg">
              Simple calculators that help you understand your debt and plan
              your investments. Get clear numbers before you make your next
              financial move.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <a
              className={buttonVariants({ size: "lg" })}
              href="/credit-card-debt-calculator"
            >
              Calculate debt payoff
              <ArrowRightIcon data-icon="inline-end" />
            </a>
            <a
              className={buttonVariants({ variant: "outline", size: "lg" })}
              href="/investments-calculator"
            >
              Estimate investment growth
            </a>
          </div>
        </div>

        <Separator />

        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <h2 className="font-heading text-2xl font-semibold tracking-tight">
              Calculators built for real-life decisions
            </h2>
            <p className="text-sm text-muted-foreground">
              Choose a tool to get started.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <Card key={feature.title} className="h-full">
                  <CardHeader>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex flex-col gap-1">
                        <CardTitle className="text-lg">{feature.title}</CardTitle>
                        <CardDescription className="leading-6">
                          {feature.description}
                        </CardDescription>
                      </div>
                      <div className="bg-muted text-foreground flex size-9 shrink-0 items-center justify-center rounded-lg ring-1 ring-foreground/10">
                        <Icon className="size-4" />
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <ItemGroup className="gap-2">
                      {feature.points.map((point) => {
                        const PointIcon = point.icon;

                        return (
                          <Item
                            key={point.title}
                            variant="muted"
                            size="sm"
                            className="rounded-lg"
                          >
                            <ItemMedia variant="icon" className="text-muted-foreground">
                              <PointIcon />
                            </ItemMedia>
                            <ItemContent>
                              <ItemTitle>{point.title}</ItemTitle>
                              <ItemDescription>{point.description}</ItemDescription>
                            </ItemContent>
                          </Item>
                        );
                      })}
                    </ItemGroup>
                  </CardContent>
                  <CardFooter className="flex-wrap gap-2">
                    <a
                      className={buttonVariants({ variant: "ghost" })}
                      href={feature.href}
                    >
                      {feature.cta}
                      <ArrowRightIcon data-icon="inline-end" />
                    </a>
                    {"secondary" in feature ? (
                      <a
                        className={buttonVariants({ variant: "ghost" })}
                        href={feature.secondary.href}
                      >
                        {feature.secondary.title}
                        <ArrowRightIcon data-icon="inline-end" />
                      </a>
                    ) : null}
                  </CardFooter>
                </Card>
              );
            })}
          </div>
        </div>

        <Card size="sm">
          <CardContent className="py-1">
            <ItemGroup className="gap-2 sm:flex-row sm:gap-4">
              <Item size="sm" className="px-0">
                <ItemMedia variant="icon" className="text-muted-foreground">
                  <CalculatorIcon />
                </ItemMedia>
                <ItemContent>
                  <ItemTitle>Clear inputs</ItemTitle>
                  <ItemDescription>
                    Focus on the numbers that matter.
                  </ItemDescription>
                </ItemContent>
              </Item>
              <Item size="sm" className="px-0">
                <ItemMedia variant="icon" className="text-muted-foreground">
                  <LineChartIcon />
                </ItemMedia>
                <ItemContent>
                  <ItemTitle>Practical insights</ItemTitle>
                  <ItemDescription>
                    Understand outcomes before you commit.
                  </ItemDescription>
                </ItemContent>
              </Item>
              <Item size="sm" className="px-0">
                <ItemMedia variant="icon" className="text-muted-foreground">
                  <PiggyBankIcon />
                </ItemMedia>
                <ItemContent>
                  <ItemTitle>Built for planning</ItemTitle>
                  <ItemDescription>
                    From paying down debt to growing savings.
                  </ItemDescription>
                </ItemContent>
              </Item>
            </ItemGroup>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
