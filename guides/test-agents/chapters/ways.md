# Choose what to compare

## What can I compare?

Agents, ways, and the guide itself. A way is one setup for giving the agent your product. This site's runs compare three ways: its connector with every guide's tools, the connector of one guide, and only the site's address with no connector.

## Does the guide help at all?

Run the same test with the guide and without it, and mark that test `baseline: true`.

This site's clean-sheet proof gives the run with the guide the task, the guide's address and one connector. The run without it gets the same task with no address, no connector and no skill. Either way the agent keeps its own web and command tools.

A run without the guide makes no call to grade, so it is judged by its answer. This site runs a test both ways only when the test gives a rule for the answer: it names the guide's id, or lists the guide's steps in order. Decide it with `decisions/ways.s0`.

## What does the address way measure?

Whether an agent given only a link finds your connector and uses it. A run passes there only when the agent called the right tool through the connector; an answer read off the pages does not count.

In this site's 630 runs of 2026-12-06, Claude Code passed 1 of its 105 address runs and Codex 6 of 105. That is the case for handing agents the connector, not only a link.

## How many times should each test run?

More than once. Claude Code's tests for plugins run each case three times by default, because one run of an agent tells you little. So the runs number tests, times agents, times ways, times three.

## How do I keep the comparison fair?

Change one thing. To compare two ways, keep the tests and the agent the same. To compare two agents, keep the tests and the way the same. OpenAI's guide on testing agents says to run the same cases before and after a change.
