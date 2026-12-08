# Find the gaps

## What is a gap?

A place where the graph does not hold together: a rule with no source, an id that names nothing, a source nothing comes from, or one word with two meanings.

## How do I find them?

Give your three lists to the `build_subject_graph` tool on this site's connector. It returns each gap with the thing it is on, the kind of gap and a sentence that says what is wrong. There are six kinds:

- `no_source`: a rule or a word names no source.
- `unknown_source`: a source id is not in your sources.
- `unknown_word`: a word id is not in your words.
- `unused_source`: nothing comes from this source.
- `two_meanings`: two words share a name and differ in meaning.
- `empty`: there are no sources, no words or no rules.

## When is the graph ready?

When the tool returns no gaps and `ready` is true. Fix the lists, then run the tool again.

```yaml
# Before (gaps: no_source on r1, unused_source on old)
sources: [{id: policy, title: Release Policy}, {id: old, title: Old Notes}]
rules: [{id: r1, says: Every release passes the gate., sources: [], words: [gate]}]

# After (ready: true, gaps: [])
sources: [{id: policy, title: Release Policy}]
rules: [{id: r1, says: Every release passes the gate., sources: [policy], words: [gate]}]
```
