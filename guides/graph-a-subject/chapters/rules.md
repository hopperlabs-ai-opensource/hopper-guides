# Write the rules

## What is a rule?

One sentence about your subject that is true or false. "The description of a skill is at most 1024 characters" is a rule. "Descriptions should be clear" is not, because nobody can check it.

```yaml
- id: description-length
  says: The description of a skill is at most 1024 characters.
```

## How much goes in one rule?

One fact. If the sentence needs "and", write two rules. A small rule is easy to hold against its source, and an agent can quote it whole.

## Which rules come first?

The ones people get wrong, and the ones that hold a number. Copy each number from the source as it reads today, not from memory.
