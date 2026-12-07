# Record every call

## What do I keep from each run?

Everything the command printed, saved to its own file. That file is the transcript. From it, list every tool call: the tool chosen, the facts it was given, what came back and any error. Keep the seconds the run took too.

Anthropic's article on tools says to record more than pass or fail: how long each run took, how many tool calls it made, and the tool errors.

## What does one recorded call look like?

One line per call, in the order they happened. A call that failed has `error` with the message and no `result`.

```json
{"tool": "mcp__notes__search", "arguments": {"query": "lease"}, "result": {"items": [{"id": "n1"}]}}
```

## Why keep the calls when the answer was right?

Because two runs can both pass and still differ. One used a single call. The other needed several and hit errors first. The scoreboard should show that.
