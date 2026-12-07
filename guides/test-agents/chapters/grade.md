# Grade the result

## What decides pass or fail?

What the agent produced, held against what you said must be true. Anthropic's advice is to grade what the agent produced, not the path it took. A run that made an extra call and still got the right result passes.

## What does the grader look at?

Four things, in this order. A run passes when all of them hold.

- `correct_tool`: some call used the tool you expected.
- `arguments`: that call was given the facts you named. Looked at only if you named some.
- `answer_returned`: that call has a result and no error.
- `assertion_1`, `assertion_2` and so on: each fact you wrote holds in that result.

## What if the agent renames my tool?

The grader compares the last part of the name. Claude Code calls `search` on `notes` `mcp__notes__search`. Gemini CLI calls it `mcp_notes_search`. Both count as `search`.
