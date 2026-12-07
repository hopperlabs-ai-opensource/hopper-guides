# Name the tools to call

## Why name tools in a skill?

A skill says how the job is done. A connector's tools do the parts an agent cannot do alone, such as reading your notes. Name each tool exactly in the body, say when to call it, and say what to do when the connector is not there.

```markdown
1. Call `search` on the `notes` connector with the dates of the week.
2. If the connector is not connected, ask for the notes as text.
```

## What about keys and passwords?

None go in the skill. Everyone you share a skill with gets all of its files. Anthropic's advice is to reach an outside service through a connector instead, so that each person signs in with their own account.

## How does this site's skill do it?

Its list of tools is not typed by hand. It is made from the guide's tasks, so the skill cannot name a tool the connector does not have. The author writes only when to use the skill and how to help.

## Can a skill say which tools it may use?

The specification has an optional `allowed-tools` line in the front matter: tool names separated by spaces, approved in advance. It is marked experimental, and agents treat it differently. Claude Code lets the skill use those tools without asking. Grok Build reads the line, but it neither grants nor restricts a tool.
