# Wire Clerk identity and billing

## How do Clerk and Stripe split customer identity and billing?

Clerk handles passkey and email-code sign-in, multi-tenant Organizations, and recurring subscription billing, while Stripe settles direct one-time purchases like books, courses, credit packs, and advisory calls. Products read feature entitlements from Clerk rather than hardcoding plan names.

- Use `clerk.hopperlabs.ai` (or your dedicated Clerk tenant) for customer sign-in and organization RBAC (`owner`, `admin`, `operator`, `viewer`).
- Keep recurring plans (`free_user`, `pro`, `premium`, `ultra`, `ultra_founding`, `enterprise`) aligned in Clerk Billing.
- Reconcile one-time Stripe purchases cleanly into member credits and entitlements.

## Should application code check tier names or features?

Check features, never tier names. Feature gates let you adjust prices, add a founding rate, or introduce Enterprise entitlements without editing application routes or database queries.
