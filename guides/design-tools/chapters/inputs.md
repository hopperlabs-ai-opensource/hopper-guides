# Make wrong input hard

## How do I name and describe an input?

Name it for exactly what it holds, and give it one sentence that says what to put in, with an example. Anthropic's example: use `user_id`, not `user`. An input with no description leaves the agent to guess.

## How do I stop values that cannot be right?

Let the schema refuse them. Where only a few values are allowed, list them with `enum`. Set limits and a default. Mark what is required. OpenAI's guide says to use enums and object structure to prevent invalid states.

Do not ask for a fact you already know. OpenAI's guide says not to make the model fill arguments you already know.

## What if the tool takes nothing?

It still needs a schema. The specification says `inputSchema` must be a valid schema and never null. For a tool with no inputs it recommends this form:

```json
{ "type": "object", "additionalProperties": false }
```
