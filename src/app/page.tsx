import { ArrowUpRightIcon, CalculatorIcon } from "lucide-react";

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
import { Separator } from "@/components/ui/separator";

export default function Home() {
  return (
    <main className="flex flex-1 items-center justify-center bg-muted/30 px-6 py-16">
      <div className="flex w-full max-w-lg flex-col gap-8">
        <div className="flex flex-col gap-3">
          <Badge variant="secondary" className="w-fit">
            <CalculatorIcon data-icon="inline-start" />
            Scaffold ready
          </Badge>
          <h1 className="font-heading text-4xl font-semibold tracking-tight text-balance">
            FinCalc
          </h1>
          <p className="text-base text-muted-foreground">
            A clean starting point wired up with Next.js, Tailwind CSS, and
            shadcn/ui as the default component library.
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>What&apos;s included</CardTitle>
            <CardDescription>
              Drop components into <code>src/components/ui</code> and compose
              pages from them.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-3 text-sm">
            <div className="flex items-center justify-between gap-4">
              <span className="text-muted-foreground">Framework</span>
              <span className="font-medium">Next.js 16 · App Router</span>
            </div>
            <Separator />
            <div className="flex items-center justify-between gap-4">
              <span className="text-muted-foreground">Styling</span>
              <span className="font-medium">Tailwind CSS v4</span>
            </div>
            <Separator />
            <div className="flex items-center justify-between gap-4">
              <span className="text-muted-foreground">Components</span>
              <span className="font-medium">shadcn/ui · Base UI · Nova</span>
            </div>
            <Separator />
            <div className="flex items-center justify-between gap-4">
              <span className="text-muted-foreground">Icons</span>
              <span className="font-medium">Lucide</span>
            </div>
          </CardContent>
          <CardFooter className="gap-2">
            <a
              className={buttonVariants()}
              href="https://ui.shadcn.com/docs/components"
            >
              Browse components
              <ArrowUpRightIcon data-icon="inline-end" />
            </a>
            <a
              className={buttonVariants({ variant: "outline" })}
              href="https://ui.shadcn.com/docs/cli"
            >
              shadcn CLI
            </a>
          </CardFooter>
        </Card>
      </div>
    </main>
  );
}
