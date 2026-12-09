---
title: "Does a connector need sign-in?"
description: "Not while it is public and only reads. Add sign-in before a tool changes something or shows something private."
published: 2026-12-08
kind: Deciding
view: now
step: host
order: 1
---

Not while it is public and only reads. Claude's apps offer "No sign-in" as a choice when you add a connector, and Codex connects to a server without it. Add sign-in before a tool changes something, or shows something that belongs to one person.

[Put it at an address](/steps/#host) is the step where this is decided.

## What you still owe without sign-in

No sign-in does not mean no checks. The official package's handler checks neither the `Origin` header nor the `Host` header, so as it comes it answers a request from any web page, including one that points its own name at your server's address. Put `originValidationResponse` and `hostHeaderValidationResponse` in front of the handler, with the names you serve.

## The address must be public either way

Claude's apps and ChatGPT connect from their makers' servers, not from your computer. An address on your own machine answers curl and still fails in those apps. Host the server at a public https address, or use a tunnel the app supports.

## Do not remember a caller between calls

Since revision 2026-07-28 of the protocol there is no session to keep state in. A server that remembers a connection loses what the first call made, or shows one person another's. Give back a handle, such as a basket number, and take it as an ordinary argument on the next call. That works the same with sign-in and without it.
