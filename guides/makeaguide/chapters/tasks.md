# Say what an agent can do

## What is a task?

Something an agent can do with the guide beyond reading it: check a file, or work out an answer. Each task in `tasks.yaml` names the tool that does it, the facts it needs and the fields it gives back. Make reading the guide the first task.

## Does a task need a new tool?

Only when no tool the connector already has can do it with the facts the task holds, and its result can be checked. `decisions/tasks.s0` writes that choice down.

## Why spell out the inputs and outputs?

So the agent can fill them in. Anthropic's advice is to describe a tool the way you would to a new hire, and to state its inputs and outputs clearly.

In the Model Context Protocol, every tool has a unique name and a JSON Schema for the parameters it expects. Add one worked example per task in `tests/golden/`: these inputs, this result.
