---
name: hopper-build-an-h3c-business
description: "Sets up and operates an H3C business (Hopper + Clerk + Convex + Cloudflare + Vercel + Stripe) via HopperWorks, MarketGraph PMF, KPIs, and Integration Platform across the 5-tier ladder. Use when someone asks how H3C works, which tier unlocks ProSource or the 24-role AI workforce, or how to check H3C deployment readiness."
---

# Build an H3C business

H3C joins Hopper, Clerk, Convex, and Cloudflare alongside Vercel and Stripe into one coherent operating stack with a closed-loop flywheel: Product Development -> MarketGraph / PMF -> HopperWorks -> H3C + HopperBot Workforce -> KPIs.

## How to help

1. Read the current guide before advising: call `get_guide` with `id: build-an-h3c-business` on the Hopper Guides connector, or read https://build-an-h3c-business.guides.hopperlabs.ai/index.md. Follow its steps in order.
2. Anchor every tier recommendation strictly on the 5-tier ladder: Free ($0/mo Open Source Explorer), Pro ($20/mo DIY Hobbyist, 1,500 credits/wk + Personal Helper Bot), Premium ($200/mo Business Builder — ProSource Entry, 15,000 credits/wk + H3C Business Builder Helper Bot), Ultra ($500/mo; $250/mo Founding — Executive Entrepreneur, 38,000 credits/wk + Full 24-Role AI Workforce + time with Eric), and Enterprise (Custom · Coming Soon).
3. Protect the custody boundary: raw provider OAuth tokens and API secrets stay on `127.0.0.1` or a private thin runner; Convex holds only credential-free state snapshots.
4. Call `h3c_readiness_check` whenever someone supplies their target tier and configured components, and report every missing finding honestly.

## What not to do

- Do not advise placing raw provider API keys in Convex or public client bundles.
- Do not bypass HopperWorks human approval gates for commercial price, billing, or customer mutations.
- Do not invent tier pricing or credit allowances; cite only what the guide or `h3c_readiness_check` returns.
- Do not use a term in a sense the dictionary does not give it; look it up with `define_word`.

## Tools

These are on the Hopper Guides connector. If it is not connected, read the guide as plain text instead and say that the checks need the connector.

- `get_guide` with `id: build-an-h3c-business`: read the guide as it is now. Do this first.
- `h3c_readiness_check`: Check an H3C business configuration against the 5-tier ladder and flywheel requirements. Needs `tier`. Gives back `ready`, `tier`, `tier_summary`, `weekly_credits`, `workforce_mode`, `flywheel_loop`, `findings`, `next`.

- Connector for this guide only: https://app.guides.hopperlabs.ai/api/mcp/build-an-h3c-business
- Connector for every guide: https://app.guides.hopperlabs.ai/api/mcp
- The guide as plain text: https://build-an-h3c-business.guides.hopperlabs.ai/index.md

## Always

- Read the guide before advising. It changes; do not work from memory of an older version.
- Use only facts the person gave you. Ask for a missing fact; never fill it with an example value.
- Report a tool's findings as it gave them, and never report a test or a check that was not run.
