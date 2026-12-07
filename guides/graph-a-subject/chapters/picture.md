# Draw the picture

## What does the picture show?

A mind map. Your subject sits in the middle. Its sources, words and rules sit on branches around it. It is the quickest way to show someone what the subject holds.

## How do I draw it?

You do not draw it by hand. The tool returns the picture as text in `mind_map`. Mermaid, a diagram tool, writes a mind map as text whose indentation sets each level, so a Mermaid viewer draws it. A small one looks like this:

```text
mindmap
  root((Agent Skills))
    Sources
      Agent Skills specification
    Words
      Skill
      Description
    Rules
      The description of a skill is at most 1024 characters
```

## Can I change the picture?

Change the lists, not the picture. Run the tool again and the picture is made again. A picture fixed by hand soon says something the lists do not.
