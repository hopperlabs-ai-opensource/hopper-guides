# Write what it does not know

## What goes under the front matter?

Only what the agent does not already know: your steps, your format, your rules, the names of your things. It knows how to sum up a week. It does not know that your report starts with risks and never names a customer.

Anthropic's advice is the same: add only the context the model does not already have.

## How exact should it be?

Exact where a mistake costs something, loose where judgment is fine. Give the exact order or the exact command for a step that must not vary. Give the goal for a step where any sensible way will do.

Anthropic pictures the first as a narrow bridge with cliffs on both sides, and the second as an open field.

## How long can it be?

Under 500 lines, and the specification recommends under 5000 tokens. The whole body is loaded each time the skill is used, so every line you add is read on every run.

When it grows past that, the next step says where the extra goes.
