# Measure the loop and check readiness

## Which numbers does the loop measure?

MRR, retention, gross margin, CAC payback and cash runway for each company, each with its denominator and the window it was observed in. HopperLabs' business file sets a margin floor of 70%.

## When is a change finished?

When the change in its KPIs is recorded for that company and the features Clerk grants still match the plan. The flywheel playbook checks both before it moves to the next company.

## What does the readiness check check?

Only what you tell it. `h3c_readiness_check` takes a tier and eight yes-or-no answers about your setup, and works out its answer from them alone; it looks at nothing live.

- Free needs nothing, so it is always ready.
- Pro needs only Clerk.
- Premium, Ultra and Enterprise need all eight: Clerk, Convex, Cloudflare, Vercel, Stripe, Integration Platform, MarketGraph PMF and KPI telemetry. Enterprise is also reported as coming soon.

Its prices, credits and features are copied from `business.json` at one commit. It returns that file's commit and SHA-256 as `source`, so you can see when the file has moved on.

## Does ready mean ready?

No. It means your answers cover what the tier needs. Prove each part on its own: sign in, call the desk, fetch the page and compare its fingerprint.
