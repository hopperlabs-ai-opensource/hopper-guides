# Choose what to compare

## What is a way?

One setup for giving the agent your product. This site compares three: the connector with every guide's tools, the connector of one guide, which holds fewer tools, and only the site's address pasted into the request with no connector at all.

## What does the address way measure?

Whether an agent given only a link finds your connector and uses it. On this site's runs, both agents read the pages and answered from them, often correctly, but almost never reached the connector. That is the case for handing agents the connector or the plugin, not only a link.

## How many times should each test run?

More than once. Claude Code's own test runner for plugins runs each case three times by default, because one run of an agent tells you little. Three is a fair place to start.

So the number of runs is tests, times agents, times ways, times three.

## How do I keep the comparison fair?

Change one thing. To compare two ways, keep the tests and the agent the same. To compare two agents, keep the tests and the way the same. OpenAI's guide on testing agents says to run the same cases before and after a change.
