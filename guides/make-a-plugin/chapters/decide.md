# Decide what it carries

## What is a plugin?

A folder of parts that a client installs and loads as one unit. In Claude Code the parts are skills, agents, hooks, MCP servers and others. A ChatGPT or Codex plugin can hold skills, an MCP server, both, and lifecycle hooks.

## Do I need one?

Only when the parts should travel together. Skills, subagents, hooks and MCP servers all work on their own, without a plugin.

Claude Code's documentation says to make a plugin when several parts should be packaged as one unit, shared, installed in many projects or released in versions. OpenAI's says it another way: a skill for reusable instructions for a focused task, a plugin for an installable package that combines instructions with connected services or other tools.

## What does a plugin cost the person who installs it?

Context, running processes and trust.

The name and description of each skill, agent and command Claude can call on its own sit in its context on every turn, even when nothing from the plugin runs. The plugin's MCP servers run alongside every session where it is enabled, and its hooks fire at their events. What a plugin runs, it runs as the person who installed it.

## What goes in it first?

The smallest set of parts that does the job. OpenAI's documentation says to start there and add an MCP server or a UI later.

Make each part before you package it: a skill with the guide Write a skill, a connector with the guide Give your product a connector. This guide packages what they make.

## How do I decide?

Count the parts and say who will get them. Run `decisions/decide.s0`: make a plugin when two or more parts are used together, or when you will share them, install them in many projects or release them in versions. With no parts yet, make the parts first.
