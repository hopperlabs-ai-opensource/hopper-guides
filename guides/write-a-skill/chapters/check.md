# Check the skill

## What does the check read?

The folder's name and the whole text of `SKILL.md`. It checks the front matter, the name against the folder, the length and wording of the description, and the length of the body. List the folder's other files too, and it checks every link.

Ask an agent that has this site's connector to check your skill. It answers `ready`, with one finding for each thing to fix. The specification names a checker of its own as well: `skills-ref validate ./my-skill`.

## Is a clean check enough?

No. The check says the folder is well formed, not that the skill does the job. Run the requests you wrote in the first step, in every agent that will use the skill, and read what each one did.

Anthropic's advice is the same: test a skill with every model you plan to use it with.

## How do I know the skill helped?

Run the same requests without it, and compare. For a Claude Code plugin, `claude plugin eval` does both: it runs each case with the plugin and again with no plugin loaded, and the difference between the two scores is what the plugin added.
