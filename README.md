# Just Eat Mini-SERP — Technical Exercise

## Context
Last week a teammate used an AI coding assistant to ship the **50% Off Delivery Fee** experiment and cuisine filters on our React SERP page (PR #12, `feat/delivery-fee-promo`). It was merged ahead of Friday's release cut and is now on `main`.

Since release, the following have been reported:
- The page crashes (white screen) for some searches/filters
- Search results sometimes don't match what was typed
- Some customers are seeing the wrong delivery fee
- The experiment dashboard numbers look inflated
- Searching during an upstream outage leaves the page stuck

## Your task
1. **Investigate** with `git log` and `git blame` on `src/components/SerpResults.tsx` to understand where the problems were introduced and how the change landed.
2. **Review** the code that was merged and list the issues you find, in priority order.
3. **Fix** the most important ones on a new branch, with tests that prove the fixes.

## Local setup (Node 22.12+ (Node 26 LTS recommended, see `.nvmrc`))
```bash
npm ci
npm run dev       # local dev server
npm test          # Vitest (watch mode)
```

## AI policy
You are welcome and encouraged to use your normal local IDE and AI coding assistant (Cursor, Copilot, Claude, etc.). We are evaluating your technical judgment, verification discipline and end-to-end product thinking, not syntax memorisation.

## Tips for reproducing issues locally
- Type quickly in the search box (`"p"`, `"pi"`, `"piz"`) to observe latency behaviour.
- Type `"fail"` to simulate a 503 upstream outage.
- Filter by `burgers` or view `all` to see incomplete partner payloads.
- Open the browser DevTools console to watch `[Experiment Exposure]` telemetry events.
