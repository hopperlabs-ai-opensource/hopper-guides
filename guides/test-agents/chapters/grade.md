# Grade the result

## What decides pass or fail?

What the agent produced, held against what you said must be true. Anthropic's article on testing agents says it is often better to grade what the agent produced, not the path it took. A run that made an extra call and still got the right result passes.

## What does the grader look at?

Four things, in this order. A run passes when all of them hold; `decisions/grade.s0` writes the rule down.

- `correct_tool`: some call used the tool you expected.
- `arguments`: that call was given the facts you named. Looked at only if you named some.
- `answer_returned`: that call has a result and no error.
- `assertion_1`, `assertion_2` and so on: each fact you wrote holds in that result.

## What if the answer is right but the tool is not?

Say which one the test is about. This site's clean-sheet proof judges a run by its answer when the test gives a rule for one, and keeps the grader's checks beside it.

When both agents were asked to find the guide on making guides, each named it correctly but neither called `search`, the tool the test expected. The answer passed; the tool check failed.

## What if the agent renames my tool?

The grader compares the last part of the name. `mcp__notes__search`, `mcp_notes_search` and `notes.search` all count as `search`.
