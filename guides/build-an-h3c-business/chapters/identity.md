# Wire Clerk sign-in and billing

## How do members sign in?

With Clerk. HopperLabs' members sign in at `clerk.hopperlabs.ai` with a code sent by email or a passkey, never a password, and anyone may sign up. A member may be a person or an organization, and members create organizations themselves.

## Who may do what in an organization?

In HopperWorks' desk, only an organization's admins (`org:admin`) may do what needs an admin; any other member gets `ORG_ADMIN_REQUIRED`. Someone who is not a member gets `ORG_ACCESS_DENIED`.

## Who takes the money?

Two lanes, kept apart.

- Clerk Billing runs the memberships: month to month, paid ahead, cancel to the end of the month, no refunds.
- Stripe takes one-time purchases: books, courses, credit packs and Ultra calls.

Only a membership that is active grants its features.

## Should my product check the plan or the feature?

The feature. Products check features such as `prosource_kits`, never plan names, so a plan can be priced or renamed without touching product code.
