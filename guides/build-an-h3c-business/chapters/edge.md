# Host on Cloudflare and Vercel

## How do Cloudflare and Vercel split edge delivery?

Cloudflare runs static edge sites, custom domains, Workers, multi-tenant D1 SQLite workflows, and signed R2 release archives with strict Content-Security-Policy headers, while Vercel hosts public documentation hubs and guide properties. Both build deterministically from versioned inputs with zero inline scripts.

- Declare `assets` (`directory: "./output/site"`, `html_handling: "auto-trailing-slash"`) and `routes` in `wrangler.jsonc`.
- Emit `.well-known/hopper-site.json` containing the SHA-256 digest of `index.html` and strict `_headers` (`X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, strict CSP).
- Scan every built file against sensitive-term policies before deployment.

## Why verify a site marker digest before promoting a domain?

Pinning the SHA-256 digest of `index.html` inside `.well-known/hopper-site.json` lets post-deploy verification confirm the exact admitted bytes are live on the custom domain.
