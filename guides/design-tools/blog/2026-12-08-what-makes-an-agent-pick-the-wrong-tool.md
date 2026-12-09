---
title: "What makes an agent pick the wrong tool, or fill it in wrong?"
description: "A description that never says when, an input named for its type, a result with no identifiers, and a name one app refuses."
published: 2026-12-08
kind: Fixing
view: now
step: describe
order: 1
---

Four things. The first two were on this site's own tools until 2026-12-07, when `check_tools` reported them.

## The description never says when to use it

Our `search` and `fetch` tools had two sentences each, 213 and 180 characters. Each sentence was spent on what the tool does and what it takes or returns. Neither said when to use it. Each gained a sentence that does.

Claude's documentation asks for at least three to four sentences, more if the tool is complex. Put what matters most first: for a tool it loads at the start, Claude Code keeps 4,096 characters of the description. See [Describe it for a newcomer](/steps/#describe).

## An input is named for its type

Our `get_guide` and `fetch` took an input called `id`. An agent has to guess which id. They became `guide_id` and `result_id`. Name the input for what it holds, and say in its description where the value comes from. See [Make wrong input hard](/steps/#inputs).

## The result does not carry what the next call needs

Return the identifiers the next call needs, each with a readable name beside it. Anthropic's article warns against low-level identifiers on their own. See [Return what comes next](/steps/#outputs).

## The name passes one app and fails another

The Model Context Protocol specification allows a tool name of 1 to 128 characters and allows a dot. Claude's API refuses a dot, and Claude's connector directory allows 64 characters or fewer. Until 2026-12-07 this guide said a dot was fine. Write letters, digits, underscore and hyphen, 64 or fewer, and every app accepts it. See [Name each tool plainly](/steps/#names).

## Hints are not the fix

With no hints, an app takes a tool to change things and to be destructive, so set them from what a call really changes. They tell the app what to expect. They do not make the tool safe: make the tool itself refuse what it must not do.
