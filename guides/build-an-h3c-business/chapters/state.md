# Deploy Convex control state

## What belongs in Convex and what stays on 127.0.0.1?

Convex holds reactive application state, `hopperworks-desk` operational workflows, run leases, and credential-free quota snapshots. Raw provider OAuth tokens and API secrets never enter Convex; they stay strictly inside your local loopback owner on `127.0.0.1` or your VPC thin runner.

- Verify Clerk JWT issuer tokens on every Convex query and mutation so tenants remain isolated.
- Sync only credential-free state snapshots, job statuses, and cohort telemetry.
- Pair Convex state with local WAL SQLite journals so offline work stays deterministic.

## Why keep credentials out of the shared state plane?

Separating state custody from secret custody shrinks blast radius. Even if a team dashboard or browser session is audited or inspected, zero provider API keys exist in the cloud database.
