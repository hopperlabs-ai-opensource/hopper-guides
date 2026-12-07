# Link each to its source

## How do I link a rule?

Add two short lists to the rule: the ids of the sources it comes from, and the ids of the words it uses. Each id is a link to an entry in another list.

```yaml
- id: description-length
  says: The description of a skill is at most 1024 characters.
  sources: [spec]
  words: [skill, description]
```

## Do words need links too?

Yes. A definition is a claim, so give each word the source its meaning comes from. Where one word helps explain another, name it under `also`.

## What do I have now?

A graph. Every source, word and rule is a thing, and every id that names another thing is a link. From a rule you reach its source and its words. From a source you reach every rule that rests on it.
