# Say what must be true

## What goes beside each task?

The tool you expect, the facts it must be given, and facts that must hold in the result. Each one is either so or not. A task with these beside it is a test.

A fact about the result has three parts:

- `path`: where to look in the result, such as `/ready` or `/items`.
- `operator`: `equals`, `nonempty`, `object_contains` or `some_object_contains`.
- `value`: what to compare with, when the operator needs one.

## How strict should a fact be?

Strict about the answer, loose about its wording. Anthropic warns against tests that reject a correct answer over formatting, punctuation or another valid phrasing. Compare one field with one value. Do not compare whole sentences.

## What cannot be checked?

"The answer is helpful." Nobody can say yes or no to that, so it is not a fact. Rewrite it as something you can find in the result.
