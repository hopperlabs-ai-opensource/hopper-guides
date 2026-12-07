# Write agent instructions

## Decide what belongs in it

### What is an instruction file?
### What goes in it?
### What goes somewhere else?
### When do I add a line?
### How do I decide?

## Write what agents cannot find out

### What does the file hold?
### Which line matters most?
### What do I leave out?
### How do I write each line?
### What never goes in it?
### What does a small one look like?

## Put AGENTS.md at the root

### What is AGENTS.md?
### Who reads it at the root?
### What about other names?
### And Gemini CLI?
### Why commit it?

## Bring it to Claude Code

### Does Claude Code read AGENTS.md?
### What is the fix?
### Why not write "read AGENTS.md"?
### What about my own CLAUDE.local.md?
### Can I use a symlink instead?
### Does Grok Build read the CLAUDE.md too?
### How do I decide?

## Scope a part with nested files

### When does a folder get its own file?
### How does each agent read it?
### What about AGENTS.override.md?
### How do I see what an agent reads in a folder?

## Carry rules folders across agents

### What is a rules file?
### How does Claude Code read .claude/rules/?
### How does Grok Build's terminal read them?
### And its Agents Window?
### So where does a rule for every agent go?
### Can a rule point at another file?

## Stay under each agent's limits

### How long can a file be?
### What about files that load later?
### A line keeps being ignored. Do I add IMPORTANT?
### What survives /compact?

## Check what each agent reads

### How do I check the files?
### What then?
### Does a clean check mean the agents follow it?
### How do I keep it true?
