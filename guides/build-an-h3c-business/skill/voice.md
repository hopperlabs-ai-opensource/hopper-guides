---
description: Sets up and runs a business on H3C (Hopper plus Clerk, Convex and Cloudflare, with Vercel and Stripe) the way HopperLabs runs its own, with HopperWorks, MarketGraph PMF, KPIs and Integration Platform. Use when someone asks which H3C tier gives what, how sign-in, billing, state and pages are wired, which changes wait for a person, where credentials go, or whether their H3C setup is ready.
---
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
