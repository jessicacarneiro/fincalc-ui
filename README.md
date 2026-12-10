# FinCalc UI

Next.js app scaffolded with TypeScript, Tailwind CSS v4, and shadcn/ui.

## Getting Started

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## API configuration

Forms submit to a separate API. Set these in `.env.local` (or `.env`):

```bash
NEXT_PUBLIC_API_BASE_URL=http://localhost:3003
NEXT_PUBLIC_API_KEY=dev-only-change-me-please
```

`NEXT_PUBLIC_` variables are inlined into the browser bundle at build time, so
this key is visible to anyone who loads the app — it is a development
convenience, not real secret protection. Keep any genuinely sensitive key on a
server (for example behind a Next.js route handler).

When the base URL is unset, requests use same-origin relative paths such as
`/api/v1/credit-cards-debts`.

## Stack

- [Next.js 16](https://nextjs.org/docs) — App Router, React Server Components
- [Tailwind CSS v4](https://tailwindcss.com) — configured in `src/app/globals.css`
- [shadcn/ui](https://ui.shadcn.com) — Base UI (`base`) primitives, Nova style, Lucide icons
- [next/font](https://nextjs.org/docs/app/api-reference/components/font) — Geist and Geist Mono

## shadcn/ui is the default

UI is built from shadcn/ui components in `src/components/ui`. Add more with the CLI:

```bash
npx shadcn@latest add <component>
npx shadcn@latest add dialog table select
npx shadcn@latest search -q "sidebar"
```

View, update, or restore an installed component:

```bash
npx shadcn@latest view button
npx shadcn@latest add button --diff
npx shadcn@latest docs button
```

Guidelines for this project:

- Use the existing components before writing custom markup.
- Style with semantic tokens (`bg-background`, `text-muted-foreground`) and `gap-*` spacing.
- Use `cn()` from `@/lib/utils` for conditional classes.
- Providers (`TooltipProvider`, `Toaster`) are already mounted in `src/app/layout.tsx`.
- Show feedback with `toast.add()` from `@/components/ui/toast`.

Installed components: alert, avatar, badge, button, card, checkbox, dialog,
dropdown-menu, empty, field, input, item, label, progress, select, separator,
sheet, skeleton, spinner, switch, table, tabs, textarea, toast, toggle,
toggle-group, tooltip.

## Testing

[Vitest](https://vitest.dev) with React Testing Library, jest-dom, and user-event
runs against a jsdom environment.

```bash
npm test            # run once
npm run test:watch  # watch mode
npm run test:coverage
```

Tests live next to the code they exercise:

- `src/lib/utils.test.ts` — unit tests for `cn()`
- `src/components/ui/button.test.tsx` — component tests for `Button`
- `src/app/page.test.tsx` — integration test for the home page

Configuration is in `vitest.config.mts` and `vitest.setup.ts`. Async Server
Components aren't supported by Vitest — use Playwright for those.

## Project structure

```
src/
├── app/              # routes, layout, global styles
├── components/
│   └── ui/           # shadcn/ui components
└── lib/
    └── utils.ts      # cn() helper
```
