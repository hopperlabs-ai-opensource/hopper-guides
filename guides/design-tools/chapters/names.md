# Name each tool plainly

## What makes a good name?

A verb and the thing it acts on, such as `search_notes` or `add_note`. Use only letters, digits, underscore, hyphen and dot. No spaces and no commas. Keep it to 64 characters or fewer.

The specification allows names up to 128 characters. Claude's connector directory allows 64. Write to 64 and both are met.

## What if I have many tools?

Start related tools with the same word, such as `notes_search` and `notes_add`. Anthropic's article says grouping related tools under a common prefix helps mark the boundaries between them.

A name only has to be unique inside your own connector. An agent that uses several connectors adds its own prefix to tell them apart.

## Does a tool need a title?

Yes. The `title` is the name people see, written as ordinary words, such as "Search notes". Where there is no title, people see the `name` instead.
