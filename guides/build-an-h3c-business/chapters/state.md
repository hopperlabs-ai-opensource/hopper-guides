# Keep the desk's state in Convex

## What runs in Convex?

HopperWorks' desk, the Convex project `hopperworks-desk`. At hopperworks.io a member signs in, sees the apps offered to them, downloads them, and sees their plan. HopperLabs keeps one Convex deployment for development and another for production.

## Where does the desk get its settings?

From `business.json`: the Clerk realm, the Convex deployment, the audiences and the plan. No setting is typed twice.

## How does Convex know who is calling?

It trusts Clerk. The desk names Clerk's issuer as its sign-in provider, with `convex` as the audience, and uses Clerk's default session token, because a custom token template leaves out the session id the desk needs.

## Where do keys and tokens go?

Into a vault, never into code, a build or a conversation.

- The desk keeps no secret in its repository or its build.
- Vendor credentials stay with Connectors, which keeps every credential in its vault and is the only thing that calls a vendor.
- No credential may depend on one computer: the copy everything follows must be reachable from any computer and from a phone.

An agent finds a credential through these places. It never asks a person to paste one.
