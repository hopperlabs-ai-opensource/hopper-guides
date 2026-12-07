# Make errors say what to do

## What should an error say?

What went wrong and what to try next, in plain words. Anthropic's article asks for specific and actionable improvements, not opaque error codes.

This site's error for an unknown guide repeats the id it was given, lists the guides that exist and names the tool that describes them. The agent can fix the call without asking anyone.

## How is an error sent back?

As a normal result marked `isError: true`. The specification keeps this for mistakes the agent can fix, such as a wrong input. The agent reads the message and tries again with better input.

## What if nothing was found?

Say so, and say what to try. An empty answer is not an error. This site's `search` returns an empty list with a note: "Nothing matched. Try fewer or plainer words, or call list_guides to see every guide."
