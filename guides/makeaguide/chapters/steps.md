# Write the steps

## Who reads a step?

People read it as a chapter. Agents follow it as a step in `playbook.json`. Give the two the same id and the same place in the order, and keep both in the one folder, so a person and an agent do the same job.

## How is a chapter written?

One file per step in `chapters/`, titled with an instruction of a few words. Each heading is a question the reader has at that moment, and the paragraph under it answers it first. The kit's check holds that answer to 60 words.

## How is the agent's step written?

In the Playbook graph's shape. Every step there has an id, a title, a kind and an instruction. Add the command to run and how to tell it worked, wherever there is one. A step that is a choice is of kind decision, and has its file in `decisions/`.

## Which words need defining?

Every word a newcomer would look up, one sentence each, in `words.yaml`. Then use that word, and only that word, for that thing. This site will not build when two guides give one word two meanings.
