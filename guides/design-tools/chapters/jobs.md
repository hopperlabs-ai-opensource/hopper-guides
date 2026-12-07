# Start from what people ask

## Where does a tool list start?

With what people ask your product to do, in their words. Write the requests down before you open your code. "Find the note about the launch." "Add a note." Each tool you make should finish one of these.

Starting from your code gives one tool for every function you already have. Anthropic's article calls that a common error. OpenAI's page says to think about how people will ask before you mirror what your product has inside.

## How does a request become a tool?

Ask what the agent must do to finish the request, start to end. If that takes three of your functions in a row, make one tool that does all three. OpenAI's guide says to combine functions that are always called in sequence.

For a notes product:

- "Find the note about the launch" becomes `search_notes`.
- "Add a note" becomes `add_note`.
