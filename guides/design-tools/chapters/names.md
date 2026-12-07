# Name each tool plainly

## What makes a good name?

A verb and the thing it acts on, such as `search_notes` or `add_note`. Use only letters, digits, underscore and hyphen. No spaces and no commas. Keep it to 64 characters or fewer.

The specification allows names up to 128 characters, and a dot as well. Claude's connector directory allows 64, and Claude's own API allows no dot. Write to 64 without dots and all three are met.

## What if I have many tools?

Start related tools with the same word, such as `notes_search` and `notes_add`. Anthropic's article says grouping related tools under a common prefix can help mark the boundaries between them.

A name only has to be unique inside your own connector. The specification asks an app that joins several connectors to tell tools with the same name apart, for example by putting the connector's name in front.

## Does a tool need a title?

Yes. The `title` is the name people see, written as ordinary words, such as "Search notes". Without one, an app shows the title in the tool's hints if it has one, or else the `name`.
