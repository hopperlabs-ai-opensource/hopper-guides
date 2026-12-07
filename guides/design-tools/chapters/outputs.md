# Return what comes next

## What should a tool return?

Only what the agent can use: words a person would recognise, and the identifier the next call needs. Give every identifier a readable name beside it. OpenAI's page says to return stable identifiers and enough information for follow-up calls.

This site's `search` returns an `id` and a `title` for each match. Its description says which tool takes the `id` next.

## How much should it return?

A bounded amount. Anthropic's article suggests pages, ranges, filters or cutting long results short, each with a sensible default. By default, Claude Code saves a tool output over 25,000 tokens to a file.

## Should I declare the output?

Yes, with `outputSchema`. It is optional. Once you declare it, the tool must return a result that matches it, and should return the same result as text too.
