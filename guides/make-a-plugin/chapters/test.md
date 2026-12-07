# Test it installed

## How do I try it while I work on it?

Load it for one session. `--plugin-dir` loads a plugin without installing it, and `/reload-plugins` loads your changes after you edit its files.

```shell
claude --plugin-dir ./my-first-plugin
```

## How do I test it the way people get it?

Install it from a local marketplace. For Claude Code, add the marketplace with `claude plugin marketplace add`, install the plugin from it and start a session. For Codex, `codex plugin marketplace add` takes a local folder too, and OpenAI's documentation says to install and test a local plugin with the ChatGPT desktop app.

## What is different in Codex?

New sessions and cached copies. In Codex CLI, `/plugins` opens the plugin browser, and a new session is needed before an installed plugin's skills or tools are used. The Codex IDE extension does not support plugins. ChatGPT loads the installed copy from `~/.codex/plugins/cache`, not the folder you are editing.

## Does the plugin help?

Measure it with and without. `claude plugin eval` runs test cases with and without the plugin and scores the difference: the WITH and W/OUT scores, and Δ, what the plugin contributed. Each case runs three times by default. The cases live in an `evals/` folder inside the plugin, one folder each.

## What if Δ is near zero?

Look at the skill's description first. A Δ near zero with the case's `tool_used: Skill` grader failing means Claude is not choosing the skill, and the fix is the description. To compare several agents and setups, follow the guide Test which agent does best.
