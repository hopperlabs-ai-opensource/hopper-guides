# Build an H3C business

Set up and run a business on H3C, the way HopperLabs runs its own, using HopperWorks, MarketGraph PMF, KPIs and Integration Platform across Clerk, Convex, Cloudflare, Vercel and Stripe.

- Read it: https://build-an-h3c-business.guides.hopperlabs.ai/ (plain text: https://build-an-h3c-business.guides.hopperlabs.ai/index.md)
- Its skill: [`hopper-build-an-h3c-business`](../../plugins/hopper-guides/skills/hopper-build-an-h3c-business/SKILL.md)
- Its connector: `https://app.guides.hopperlabs.ai/api/mcp/build-an-h3c-business`
- Edition 2, 2026-12-07: Rewritten to Guide spec v2 from the files of the repositories that own each product, correcting the organization roles, where credentials are kept, when a change waits for a person and what the readiness check checks, and dropping what no owner file says.

The job: Set up a business on H3C, with its plans, sign-in, billing, state, sites and connections, and run its changes through people who approve them.

At the end: A tier chosen by the features it grants, Clerk sign-in and billing, the desk on Convex, pages on Cloudflare and Vercel, connections through Integration Platform, and changes staged in HopperWorks and measured by KPIs.

## The steps

1. [Choose your tier on the ladder](chapters/stack.md)
2. [Wire Clerk sign-in and billing](chapters/identity.md)
3. [Keep the desk's state in Convex](chapters/state.md)
4. [Publish on Cloudflare and Vercel](chapters/edge.md)
5. [Connect through Integration Platform](chapters/integration.md)
6. [Stage changes through HopperWorks](chapters/flywheel.md)
7. [Measure the loop and check readiness](chapters/kpis.md)

## What this folder holds

- `guide.yaml`: what the guide is: its title, steps, status and review
- `audience.yaml`: who it is for, people and agents
- `chapters/`: the steps, as people read them
- `map.md`: the guide as an outline
- `playbook.json`: the steps as an agent follows and checks them
- `decisions/`: the steps that are decisions, as System 0 criteria
- `rails.yaml`: what an agent always does, never does, and may choose
- `claims.yaml`: each fact, when it holds, and the passages it rests on
- `sources.yaml`: the sources, with when each was read and its fingerprint
- `words.yaml`: the words it uses and what they mean
- `traps.yaml`: known mistakes and the way out of each
- `examples/`: worked examples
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

Made from commit `813ea345bb7ae19c27f6a74b11a715f61d6b03ff` of the guides; do not edit it here, the next edition replaces it.
