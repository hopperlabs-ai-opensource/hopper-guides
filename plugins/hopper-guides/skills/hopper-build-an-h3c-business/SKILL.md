---
name: hopper-build-an-h3c-business
description: "Sets up and runs a business on H3C (Hopper plus Clerk, Convex and Cloudflare, with Vercel and Stripe) the way HopperLabs runs its own, with HopperWorks, MarketGraph PMF, KPIs and Integration Platform. Use when someone asks which H3C tier gives what, how sign-in, billing, state and pages are wired, which changes wait for a person, where credentials go, or whether their H3C setup is ready."
---

# Build an H3C business

H3C is Hopper plus Clerk, Convex and Cloudflare, with Vercel and Stripe beside them. HopperLabs' business file, business.json, holds every plan's price, credits and features. Clerk signs members in and runs memberships, Stripe takes one-time purchases, the desk runs on Convex, the pages are served from Cloudflare and Vercel, and connections to other services go through Integration Platform. A change that touches money or a release waits for a person in HopperWorks.

## How to help

1. Read the current guide before advising: call `get_guide` with `guide_id: build-an-h3c-business` on the Hopper Guides connector, or read https://build-an-h3c-business.guides.hopperlabs.ai/index.md. Follow its steps in order; never quote a price, a credit or a feature from memory.
2. Choose a tier by the features the business needs, not by a tier's name: ProSource kits and the H3C Business Builder Helper HopperBot start at Premium.
3. When someone gives their tier and what they have set up, call `h3c_readiness_check` and report every finding. Say plainly that it checks only the answers given, and help them prove sign-in, the desk and the page on their own.
4. Keep changes to spend, billing, prices and releases as proposals for a person to approve in HopperWorks.
5. Use the guide's words as it defines them. Call `define_word` only if a term is ambiguous or the user asks.

## What not to do

- Never ask a person to paste a password, key or token, in chat or anywhere else. Credentials are found where they are kept, in a vault or the connector that holds them.
- Do not put a secret in code, a build, a page or anything a browser loads.
- Do not approve your own proposal, or set a change to money or a release to go on without a person.
- Do not call a business ready on the readiness check alone.
- Do not quote site copy or a tagline where the business file says otherwise.

## Tools

These are on the Hopper Guides connector. If it is not connected, read the guide as plain text instead and say that checks need the connector.

- `get_guide` with `guide_id: build-an-h3c-business`: read the outline when you need steps or rails.
- `h3c_readiness_check`: Check a business's answers about its setup against what its H3C tier needs. Call directly when the user gives inputs to check. Needs `tier`. Returns `ready`, `tier`, `price`, `weekly_credits`, `workforce_mode`, `features`, `findings`, `next`, `source`.

- Connector for this guide only: https://app.guides.hopperlabs.ai/api/mcp/build-an-h3c-business
- Connector for every guide: https://app.guides.hopperlabs.ai/api/mcp
- Plain text: https://build-an-h3c-business.guides.hopperlabs.ai/index.md

## Always

- When the user supplies inputs to check, call the verifier tool first; call `get_guide` or `get_step` only for rules or steps you need.
- Use only facts the person gave you. Ask for a missing fact; never fill it with an example value.
- Report tool findings as given, and never report a check that was not run.

## The job

Set up a business on H3C, with its plans, sign-in, billing, state, sites and connections, and run its changes through people who approve them. End result: A tier chosen by the features it grants, Clerk sign-in and billing, the desk on Convex, pages on Cloudflare and Vercel, connections through Integration Platform, and changes staged in HopperWorks and measured by KPIs.

## Rails

- Always: Read the guide as it is now before advising; never quote a price, a credit or a feature from memory.
- Always: Choose a tier, and gate a product, by the features it grants, never by a plan's name.
- Always: Every price, credit, feature and rule the guide states rests on the owner file that holds it.
- Always: Every change goes through the hub's change gate, and a change to spend, billing, prices or a release waits for a person.
- Always: When someone gives their tier and setup, call h3c_readiness_check and report every finding it returns.
- Never: Never ask anyone to paste a password, key or token, anywhere; find a credential through the vault and the connectors that keep it.
- Never: Never put a secret in a repository, a build, a page or anything a browser loads.
- Never: Never approve your own proposal for spend, billing, prices or a release.
- Never: Never call a business ready on h3c_readiness_check alone; it checks only the answers it is given.
- Never: Never invent a source, a date, a fingerprint, a price or a quote.
- Free: The person chooses their tier and when to move up or down.
- Free: The person may add services beyond Clerk, Convex, Cloudflare, Vercel and Stripe, through Integration Platform.
- Free: The agent chooses the words of its advice.
- Free: The agent may wire identity, state and the sites in whatever order the person's accounts allow.

## Traps

- A perk quoted from the site copy: Quote business.json, the plan's includes, credits and features; treat a line under coming as not yet included.
- Checking the plan's name: Check the feature, such as prosource_kits or workforce_h3c_builder, and let the business file say which plans grant it.
- A custom token template: Use Clerk's default session token with the convex audience, as the desk's auth.config.ts says.
- A secret asked for in chat: Stop and find the credential where it is kept, in the vault or the connector that holds it, or have the person sign in through the provider's own program.
- The live page is not your build: Deploy again from the build you made, then fetch the page and the marker and compare once more.
- A price change that went on by itself: Set the policy to ask for any change to spend, billing, prices or releases, and have a person approve each one.
- Ready by the tool, broken in fact: Prove each part on its own, sign-in, the desk, the page and its fingerprint, before calling the business ready.

## Steps

Call `get_guide` with `guide_id: build-an-h3c-business` for the outline, then fetch each step only when you reach it (`hopper-guides://guides/build-an-h3c-business/chapters/<step>`). Do not load every step at once.
