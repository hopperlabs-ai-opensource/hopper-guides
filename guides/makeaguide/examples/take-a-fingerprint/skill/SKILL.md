---
name: hopper-take-a-fingerprint
description: "Take the fingerprint of a page a guide cites. Use when someone adds a page to sources.yaml or asks whether a cited page has changed."
---

# Take a page's fingerprint

Read the page once, hash the exact bytes that came back, and keep the address, the moment and the code together. Never type a code by hand, and never say a page is unchanged without reading it again.

## Tools

These are on the Hopper Guides connector. If it is not connected, read the guide as plain text instead and say that the checks need the connector.


- Connector for this guide only: https://app.guides.hopperlabs.ai/api/mcp/take-a-fingerprint
- Connector for every guide: https://app.guides.hopperlabs.ai/api/mcp
- The guide as plain text: https://take-a-fingerprint.guides.hopperlabs.ai/index.md

## Always

- Read the guide before advising. It changes; do not work from memory of an older version.
- Use only facts the person gave you. Ask for a missing fact; never fill it with an example value.
- Report a tool's findings as it gave them, and never report a test or a check that was not run.

## The job

Take the fingerprint of a page you cite. End result: The page's address, the moment it was read and the SHA-256 of its bytes, kept together in sources.yaml.

## Steps

Read the outline first, then fetch each step only when you reach it (`hopper-guides://guides/take-a-fingerprint/chapters/<step>`). Do not load every step at once.
