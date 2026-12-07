# Build an H3C business

Set up and operate an H3C business using HopperWorks, MarketGraph PMF, KPIs, and Integration Platform across Clerk, Convex, Cloudflare, Vercel, and Stripe.

- Read it: https://build-an-h3c-business.guides.hopperlabs.ai/ (plain text: https://build-an-h3c-business.guides.hopperlabs.ai/index.md)
- Its skill: [`hopper-build-an-h3c-business`](../../plugins/hopper-guides/skills/hopper-build-an-h3c-business/SKILL.md)
- Its connector: `https://app.guides.hopperlabs.ai/api/mcp/build-an-h3c-business`

## The steps

1. [Choose your H3C tier](chapters/stack.md)
2. [Wire Clerk identity and billing](chapters/identity.md)
3. [Deploy Convex control state](chapters/state.md)
4. [Host on Cloudflare and Vercel](chapters/edge.md)
5. [Connect Integration Platform](chapters/integration.md)
6. [Run HopperWorks and MarketGraph PMF](chapters/flywheel.md)
7. [Track KPIs and govern changes](chapters/kpis.md)

## What this folder holds

- `guide.yaml`: what the guide is: its title, steps, status and review
- `chapters/`: the steps, as people read them
- `sources.yaml`: the sources, with when each was read and its fingerprint
- `words.yaml`: the words it uses and what they mean
- `faqs.yaml`: questions people ask, answered
- `tasks.yaml`: what the connector does for this guide
- `evals.yaml`: the tasks an agent using the guide is tested on
- `tests/golden/`: worked examples run through the connector, with what each must give back
- `evidence.yaml`: the receipts of those runs, which the guide is published on
- `skill/`: the guide as a skill an agent loads (SKILL.md), written from voice.md and tasks.yaml
- `listing.yaml`: where the guide sits among the others
- `page.yaml`: how its page shows it

## Licence

By HopperLabs, under Creative Commons Attribution 4.0 International (CC BY 4.0): see [LICENSE](../../LICENSE) and, for how to give credit, [NOTICE](../../NOTICE).

Made from commit `9f9faae0bffa539e9089590fe2c5ae20c53cd52b` of the guides; do not edit it here, the next edition replaces it.
