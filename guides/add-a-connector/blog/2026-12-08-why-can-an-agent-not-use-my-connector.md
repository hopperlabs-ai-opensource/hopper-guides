---
title: "Why can an agent not use my connector?"
description: "Six causes, each with its symptom: an empty tool list, a local address, a browser test, a missing type line, an underscore, an error with no next step."
published: 2026-12-08
kind: Fixing
view: now
step: try
order: 1
---

Start from what you see. Each of these is a mistake this guide lists as a trap, with the step that fixes it.

## The tool list comes back empty, or short

The tools were added to a server made once, outside the function given to `createMcpHandler`. That function makes a new server for every request. Make the server and add every tool inside it, and return the server from it. See [Write the server](/steps/#server).

## curl works, the app cannot connect

The address is on your own computer. Claude's apps and ChatGPT connect from their makers' servers, which cannot reach `localhost` or a private network. See [Put it at an address](/steps/#host).

## The browser shows 405

That is the right answer to the wrong question. A browser asks with GET and the address answers only POST. Send the `tools/list` request with curl and read the tools it lists. See [Ask it for its tools](/steps/#try).

## Claude Code skips the entry in .mcp.json

The entry has `url` and no `type`. Claude Code reads an entry with no `type` as a program to start on your computer. Add `"type": "http"`. See [Add it to each client](/steps/#clients).

## Gemini CLI's rules for the tools do not apply

The server's name has an underscore. Gemini CLI splits a tool's full name at the first underscore after `mcp_`, so `my_notes` is misread, with no error. Use hyphens, such as `my-notes`, and add the connector again under that name.

## The agent calls the same tool again and again

The tool answered "not found" or threw, so the agent had no words to correct its call with. Return a result with `isError` set to true that says what was wrong and the next call to make. See [Return fixable errors](/steps/#errors).
