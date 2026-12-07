# Choose its size

## Is it a note, a guide or a track?

A note when the answer fits on one screen and has no steps to check. A guide when the job has steps an agent should follow and check. A track when the job is several guides done in order. Write the answer as `size` in `guide.yaml`.

## How is the choice written down?

As a decision: a short file in `decisions/`, named for its step and written in System 0. A System 0 decision names typed inputs and works out its outputs. Its checker never runs code you wrote, and no AI model is needed to check or run a decision.

From a System 0 checkout, check the file:

```sh
node src/cli.ts check path/to/your-guide/decisions/size.s0
```

System 0 is not a published package yet, so this needs its checkout.

## What if one step is a job of its own?

Make it its own guide. Then link to it from `links` in `guide.yaml`, with the kind of link and why. Past nine steps, look for that step.

## How big may it get?

As big as the `budget` in `guide.yaml` allows: the tokens of the guide's answer to an agent, the tokens of its skill, and the minutes the job should take. The Agent Skills specification recommends keeping a skill's instructions under 5000 tokens.
