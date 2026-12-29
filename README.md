# Flight fund

A savings tracker built with AI tools for airline pilot training. Log money in or out and watch a plane
climb through each stage, by either the **modular** or **integrated** route.
Both routes share one pot of savings, so switching only changes the target.

Built with React, TypeScript, Tailwind CSS and Vite. Tested with Vitest.

## Run it

```bash
npm install
npm run dev
```
## Access via browser
https://flight-progression-fund.vercel.app/

`npm test` runs the tests and `npm run build` makes the production version in `dist/`.

## How it works

| File | Job |
| --- | --- |
| `src/data/routes.ts` | The two routes, their stages and default costs |
| `src/lib/progress.ts` | Works out progress from the savings (pure functions, tested) |
| `src/lib/money.ts` | Reads and formats money |
| `src/lib/storage.ts` | Loads and saves to `localStorage` |
| `src/hooks/useTracker.ts` | Holds the state and every function that changes it |
| `src/components/` | What you see |

## Decisions

- **No back end.** One person's data on one device does not need a server or a login.
  The trade-off is that clearing browser data deletes it, and it does not sync.
- **Money is stored as whole pence**, because decimals such as `0.1 + 0.2` are not exact in JavaScript.
- **Totals are calculated, not stored.** Only the entries are saved, so a total can never disagree with them.

## Costs

Default costs are rough UK estimates from December 2026, not quotes. Every one can be edited in the app.
