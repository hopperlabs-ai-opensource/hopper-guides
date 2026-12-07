# Stage changes through HopperWorks

## What is the flywheel?

Product Development, then MarketGraph / PMF, then HopperWorks, then H3C and the HopperBot workforce, then KPIs, and round again. MarketGraph measures demand, pricing, conversion and retention across cohorts; HopperWorks turns what it finds into commercial changes a person approves.

## What may MarketGraph do on its own?

Find an opportunity and propose. It cannot approve outreach or switch on another system: every activation is a proposal that expires, carries its evidence, and starts with its compliance not yet evaluated.

## What does a proposal look like?

The PMF engine writes it for HopperWorks as a fixed, content-addressed `hopper.pmf.business-proposal.v1`. It never changes `business.json` itself, always needs a person's approval, exposes no secret, and fails if its changes would break the margin floor or let one offer take another's sales.

## Who approves?

A person. Agents stage pricing, budget, hiring and launch decisions in HopperWorks as pending items, and never approve their own spend, billing or releases.
