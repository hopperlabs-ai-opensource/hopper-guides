# Check the list

## How do I check my tools?

Give the list to `check_tools` on this site's connector. Send each tool as it is: `name`, `title`, `description`, `inputSchema`, `outputSchema` and `annotations`. It returns findings. Each finding names the tool, the rule and what to change. The list is ready when `ready` is true.

## What does it look for?

The mistakes the steps before this one warn about, in names, titles, descriptions, inputs, hints and the size of the list. It reports:

- a name over 64 characters, used twice, or with a character other than a letter, digit, underscore or hyphen;
- no title, or a description under three sentences or 120 characters;
- an input with no description, or a vague name such as `id` or `data`;
- no hint;
- a catch-all tool, or more than 20 tools.

A missing `outputSchema` is reported as advice. It does not stop the list being ready.

## Is a clean check enough?

No. The check reads your list. It cannot watch an agent use it. Give real requests to real agents, then read what each one did.
