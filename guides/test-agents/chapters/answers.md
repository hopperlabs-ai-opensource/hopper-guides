# Say what must be true

## What goes beside each task?

The tool you expect, the facts it must be given, and facts that must hold in the result. Each one is either so or not. A task with these beside it is a test.

A fact about the result has three parts:

- `path`: where to look in the result, such as `/ready` or `/items`.
- `operator`: how to compare.
- `value`: what to compare with, when the operator needs one.

This site's grader knows four operators: `equals`, `nonempty`, `object_contains` and `some_object_contains`.

## How strict should a fact be?

Strict about the answer, loose about its wording. Anthropic's article on testing agents lists, as a weakness of graders written as code, that they break on valid answers that do not match the expected pattern exactly. Compare one field with one value, never whole sentences.

## What cannot be checked?

"The answer is helpful." Nobody can say yes or no to that, so it is not a fact. Rewrite it as something you can find in the result.
