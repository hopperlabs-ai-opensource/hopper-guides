# Connect through Integration Platform

## What does Integration Platform do?

You build a connection to a service once, and every Hopper app, bot and agent uses it through the hub, each able to do only what it was given. The hub never holds, asks for or shows a key or token, and every call it answers is journalled and returns a signed receipt.

## What may an agent read, and what may it change?

A read is offered only when its owner marks it read-only and gives an output schema. A change is offered only when the owner's entry names it exactly.

## Does a change wait for a person?

It depends on the policy for that agent and that environment: simulation, test or live.

- `auto`: the change goes on.
- `ask`: the hub answers `APPROVAL_REQUIRED` and waits for a person to say yes.
- A destructive change also needs a typed phrase.
- In the hosted hub, the one HopperBot's chat uses, every change waits for the connection's one approver, and setting `HUB_CHANGES_PAUSED` stops every change at once while reads go on.

Work out which with `decisions/integration.s0`.

## Can a change run twice by mistake?

No. Each change carries an `idempotencyKey`, and the same key sent again returns the first outcome.
