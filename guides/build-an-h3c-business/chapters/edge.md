# Publish on Cloudflare and Vercel

## Where do the pages live?

HopperLabs serves h3c.hopperlabs.ai from Cloudflare as static files on its own domain, and these guide sites from Vercel.

## What does the Cloudflare build set up?

`bun run build:cloudflare` builds the site, and `wrangler.jsonc` serves the folder `./output/site`, adding a trailing slash to page addresses.

- The build writes `.well-known/hopper-site.json`, holding the SHA-256 of `index.html`.
- It writes a `_headers` file sending a Content-Security-Policy, Strict-Transport-Security, `X-Frame-Options: DENY` and `X-Content-Type-Options: nosniff`.

## How do I know which build is live?

Fetch the page, take the SHA-256 of what came back, and compare it with the digest in `/.well-known/hopper-site.json`. If they differ, the live page is not the build you made.

## What does the build refuse?

Inline `<script>` tags, `.vercel.app` addresses and any term the site's list marks as blocking: the build stops on a blocking term. Other sensitive terms are reported and let through.
