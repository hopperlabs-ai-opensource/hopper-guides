# Make a factory

## Decide whether to build one
### When is it time to build a factory?
### When is it too early?
### When is a factory the wrong tool?
### How do I decide?

## Pin every input
### What does a factory read?
### What does pinning an input mean?
### Where are the fingerprints written down?
### What should never be an input?

## Keep one template
### Where do the differences between copies go?
### How does the template mark what the spec fills in?
### What if one kind of copy needs extra files?
### What must a template never carry?

## Make the renderer deterministic
### What does deterministic mean?
### What usually breaks it?
### What if the output needs a date?
### How do I know it is deterministic?

## List every file it made
### What goes in the manifest?
### Why fingerprint every file, not only the whole copy?
### Which files does the factory own?

## Make the checks refuse
### What should a check do when something is wrong?
### What else should a factory refuse?
### Can a check look without changing anything?
### How do I check a copy against its manifest?
### What if a check refuses something that looks fine?

## Keep a receipt of each run
### What is a receipt?
### When is a new receipt written?
### Where does the time of the run go?
### Why keep receipts at all?

## Change the template, then render again
### A generated file is wrong. Do I fix it by hand?
### Why not fix the one file?
### Where do a copy's own changes go?
### How does a copy get a newer template?
