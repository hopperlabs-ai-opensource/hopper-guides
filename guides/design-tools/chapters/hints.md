# Say what each tool changes

## What is a hint?

A true-or-false field on a tool that says what a call can change. There are four: `readOnlyHint`, `destructiveHint`, `idempotentHint` and `openWorldHint`. Claude's connector directory asks for `readOnlyHint: true` on tools that only read, and `destructiveHint: true` on tools that change or delete data.

`idempotentHint` means that calling again with the same input changes nothing more. `openWorldHint` means the tool may reach things outside your product.

## What if I leave the hints out?

The defaults assume the worst: the tool is taken to change things, and to be destructive. So a tool that only reads should say so. Claude Code runs a read-only call in parallel with other read-only calls.

## Does a hint make a tool safe?

No. A hint is not a promise. The specification says an agent's app should never decide whether to use a tool from the hints of a connector it does not trust. Make the tool itself refuse what it must not do.

Keep reading and changing in separate tools, so one hint is true for the whole tool. Claude's connector directory rejects one tool that does both.
