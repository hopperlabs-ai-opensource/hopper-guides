---
title: "Which files does a guide folder hold?"
description: "Every file by name: which sizes need it, what goes in it, and the values the check accepts."
published: 2026-12-08
kind: Reference
view: now
step: size
order: 2
---

A note needs six kinds of file and a guide needs nine more. This page names each one, says what goes in it and lists the values the check accepts, so you can write a folder without copying another guide's. [Step 2](/steps/#size) is where the size is chosen.

The folder of this guide is the worked example of every file below: [browse it](https://github.com/hopperlabs-ai-opensource/hopper-guides/tree/main/guides/makeaguide) or [download it](/download/makeaguide.zip).

## Every size

**`guide.yaml`** says what the guide is.

- `schema_version`: `hopperlabs.guide-kit.v2`.
- `id`: lowercase letters, digits and hyphens, starting with a letter. The folder has the same name.
- `title`, `description`: a few words, then one sentence.
- `size`: `note`, `guide` or `track`.
- `job`: one sentence, the job someone finishes. `outcome`: what they have at the end.
- `audiences`: a list of the readers, in words.
- `status`: `draft`, `published`, `review_required` or `deprecated`. A new folder is `draft`.
- `visibility`: `public`, `members` or `private`. `licence`: such as `CC-BY-4.0`.
- `edition`: `{number, date, changes}`. The number starts at 1 and the date is `"YYYY-MM-DD"`.
- `budget`: `{get_guide_tokens, skill_tokens, minutes}`, each a whole number above 0.
- `links`: a list of `{guide, kind, why}`. The kind is `needs`, `extends`, `alternative`, `replaces` or `part-of`.
- `reviewer`: `{name, evidence_url}` for a named outside reviewer. Otherwise `null`, with the reason as `not_attested_reason: {reviewer: ...}`.
- `owner`: `{repository, team}`. `cadence`: `{days, policy}`.
- `chapters`: a list of `{id, title, path}`, one per step, in order.

Put any value that has a colon or a comma in it inside double quotes. YAML cuts an unquoted value at the comma.

**`audience.yaml`** says who it is for.

- `people`: at least one, each `{id, who, why, wants, knows}`.
- `agents`: each `{id, stance, why, needs}`. The stance is `include` or `exclude`. `needs` lists what the agent uses, from `shell`, `files`, `mcp`, `browser` and `network`.
- An agent's `id` is one this site knows, such as `claude-code`, `codex`, `claude` or `chatgpt`. The check lists all of them when it meets one it does not know.

Whether an agent is proven is never written here. It is read from the test runs.

**`chapters/<id>.md`**, one for each entry in `chapters`.

- One `#` title: an instruction of a few words.
- Each `##` heading is a question and ends with a question mark.
- The first paragraph under it answers the question in 60 words or fewer.

**`sources.yaml`** is a list with at least one source. Each has:

- `id`, `title`, `url`, `type`.
- `retrieved_at`: the moment you read it.
- `sha256`: the fingerprint of the exact bytes that came back.
- `sha256_scope`: one sentence saying which bytes those are.

Take the fingerprint from the bytes, with a command such as `curl -s <url> | shasum -a 256`. A source you could not read holds `unavailable_reason` instead of a date and a fingerprint.

**`skill/voice.md`** starts with front matter holding a `description` that says when an agent should use the skill. Under it, write how to help. This site writes `skill/SKILL.md` from it. You do not write that file.

**`words.yaml`** is a list of `{id, term, definition}`, one sentence each. A track needs none of its own.

## A guide adds

**`claims.yaml`**, a list. Each claim has:

- `id`, `text` (one fact in one sentence) and `step` (a chapter id).
- `valid_from`: the day it became true, `"YYYY-MM-DD"`. `valid_to`: `null` while it holds.
- `cites`: a list of `{source, locator, quote_sha256}`. The source is an id from `sources.yaml`. The locator says where in it, such as `md:L12-L18`. The last is the SHA-256 of the exact quoted words, as UTF-8.

The day you wrote it is not typed in.

**`rails.yaml`** holds three lists, `always`, `never` and `free`, with at least one rail between them. Each rail is `{id, rule, why, check, steps}`. The check is `{kind, ref}`. The kind is `eval` with the id of a test in `evals.yaml`, `kit` with the name of a finding the check gives, `decision` with the path of a file in `decisions/`, or `sandbox` with the ref `sandbox`. `steps` lists chapter ids.

**`playbook.json`** is the agent's copy of the steps. It has fifteen top-level fields, and the check refuses a playbook that is missing any of them:

- `schemaVersion`: `hopper.graphs-playbook.playbook.v1`.
- `playbook`: the guide's id. `version`: `1.0.0` for a first draft. `supersedes`: `null` for a first draft.
- `title`, `summary` and `authoredBy`: text.
- `kind`: `playbook-kind:` and a lowercase name, such as `playbook-kind:procedure`.
- `publishedAt`: a time such as `2026-12-08T00:00:00Z`. A draft needs one too; give it the day you wrote it.
- `parameters`, `preconditions`, `notes` and `cites`: lists, which may be empty.
- `steps`: at least one.
- `traps`: the ids of the traps in `traps.yaml`, as plain strings such as `"restore-over-originals"`. The traps themselves stay in `traps.yaml`.

Copy [this guide's own playbook](https://makeaguide.guides.hopperlabs.ai/folders/makeaguide/playbook.json) for the shape, then change every value. For the steps:

- One step for each chapter, with the chapter's id as `step`, in the same order.
- Each step has a `title`, a `kind` and an `instruction`. Add `verification` wherever there is a way to tell it worked.
- A step that is a choice has the kind `step-kind:decision`.
- Names in `parameters` are lowercase letters, digits and hyphens: `disk-size`, not `disk_size`.

**`decisions/<step>.s0`**, one for each playbook step of kind decision, named for that step. A playbook with no decision step has no `decisions/` folder.

**`traps.yaml`**, a list of `{id, title, symptom, cause, remedy, step}`.

**`faqs.yaml`**, at least five `{id, question, answer}`.

**`tasks.yaml`**, at least one. Each task has:

- `id` and `description`.
- `inputs: {schema}`, a JSON Schema for what the agent sends.
- `output_fields`: the fields it gets back.
- `target: {kind, tool, arguments}`. The kind is `read`, `generic` or `domain`, and the tool is one the connector already has.

**`tests/golden/<task>.yaml`**, one for each task: `{id, task_id, inputs, expected, execution: {status}}`. The status is `not_run`, `passed` or `failed`. Write `not_run` until a run has really happened.

**`evals.yaml`**, at least five tests an agent should pass. Each has:

- `id`, `kind: agent-task` and `prompt`, the words a person would type.
- `expected: {tool, arguments, assertions}`.
- Each assertion is `{path, operator, value}`. The path is a JSON Pointer such as `/items`. The operator is `equals`, `nonempty`, `object_contains` or `some_object_contains`.
- `baseline: true` on a test that is also run without the guide.

## Optional, at any size

- **`map.md`**: the mind map as a heading outline. `#` is the title, `##` each chapter, `###` its points.
- **`examples/index.yaml`**: a list of `{id, title, step, path}`. Each path is inside `examples/`.
- **`blog/<date>-<slug>.md`**: posts. The front matter holds `title`, `description`, `published` and `kind`, and may name the `step` the post goes deeper on.

## Files you do not write

`skill/SKILL.md` and `evidence.yaml` are made when the guide is published. `page.yaml` and `listing.yaml` say how this site shows a guide on its pages. The check does not need them.

## When you copy a folder

Three things in a copied folder belong to the guide it came from. Change them before the first check.

1. In `tests/golden/`, every `execution.status` becomes `not_run`.
2. `decisions/` keeps only files named for a decision step in your playbook.
3. `guide.yaml` gets `status: draft` and `edition: {number: 1}` with today's date.

## Check it

Send every file to `check_guide_folder` on the connector at `https://app.guides.hopperlabs.ai/api/mcp/makeaguide`. The `files` argument is an object: each key a path inside the folder, each value that file's whole text. The [Tools page](/tools/#tool-check_guide_folder) has a request you can copy.

The answer lists what is missing, file by file, and says what to fix first. Repeat until `ready` is `true`.
