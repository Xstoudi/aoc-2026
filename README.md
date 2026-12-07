# Advent of Code 2026

## Getting started

Use Node.js 26.14.0 and pnpm 12. Install dependencies with `pnpm install --frozen-lockfile`.
Copy `.env.example` to `.env`, fill in `AOC_YEAR` and `AOC_SESSION`, then run
`pnpm run fetch:inputs` to download your puzzle inputs.

Run all days with `pnpm start`, or a single day with `pnpm start 1`.
Run `pnpm run typecheck` to check the TypeScript sources.

- `pnpm format:check` checks formatting with Oxfmt.
- `pnpm format:fix` applies Oxfmt formatting.
- `pnpm lint:check` reports lint issues with Oxlint.
- `pnpm lint:write` applies Oxlint's automatic fixes.
- `pnpm check` runs the formatting, lint, and TypeScript checks.

- [Day 1](./src/days/day1)
- [Day 2](./src/days/day2)
- [Day 3](./src/days/day3)

```
               🎄 Advent of Code 2026 🎄
┌─────┬──────────────────────┬──────┬──────────┬───────┐
│ Day │         Name         │ Part │   Result │ Time  │
├─────┼──────────────────────┼──────┼──────────┼───────┤
│  1  │      Dusty Shed      │  1   │ 43206436 │  1ms  │
│     │                      │  2   │ 69086280 │  0ms  │
├─────┼──────────────────────┼──────┼──────────┼───────┤
│  2  │ Fulminating Farmland │  1   │     3798 │  0ms  │
│     │                      │  2   │     6313 │ 123ms │
├─────┼──────────────────────┼──────┼──────────┼───────┤
│  3  │     Foggy Forest     │  1   │      320 │  1ms  │
│     │                      │  2   │     1263 │ 60ms  │
├─────┼──────────────────────┼──────┼──────────┼───────┤
│  4  │    Perilous Pier     │  1   │     8139 │  2ms  │
│     │                      │  2   │     1687 │ 12ms  │
└─────┴──────────────────────┴──────┴──────────┴───────┘
```
