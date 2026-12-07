# Track KPIs and govern changes

## How does the closed-loop flywheel verify commercial outcomes?

Every approved change executes across H3C and the HopperBot workforce, emits a verification receipt, and reports measured KPIs—weekly active builders, conversion from Free to Pro/Premium/Ultra, gross margin floor, credit utilization, and support resolution—back into Product Development and MarketGraph PMF.

- Run `h3c_readiness_check` before launch to confirm Clerk, Convex, Cloudflare, Stripe, Integration Platform, MarketGraph PMF, and KPI telemetry are wired.
- Audit weekly credit burn (`1,500` Pro / `15,000` Premium / `38,000` Ultra) against margin targets.
- Feed validated KPI wins and regressions directly into the next Product Development sprint.

## What makes a change complete in the H3C flywheel?

A change is complete only when post-deploy verification passes, receipts are archived, and the resulting KPI movement is recorded back in MarketGraph for the next cycle.
