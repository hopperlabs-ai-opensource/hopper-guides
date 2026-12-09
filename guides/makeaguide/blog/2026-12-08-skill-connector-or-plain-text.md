---
title: "Plain text, skill or connector: how should an agent get your guide?"
description: "Offer all three from one folder. Each suits a different agent: one that only reads, one that should recognise the job, one that should check its work."
published: 2026-12-08
kind: Deciding
view: now
step: tasks
order: 2
---

Offer all three, made from the same folder, and let the agent's situation pick. They are not rivals; each does a different job.

## Plain text, for an agent that only reads

The plain-text copy is the same page as Markdown, at the same address ending in `.md`, so an agent reads the words without the page around them. It needs no setup at all: a person pastes the address and the agent fetches it. It is also the weakest way, because the agent can read the steps but cannot check anything.

## A skill, for an agent that should recognise the job

A skill is a folder with a `SKILL.md` file that tells an agent when and how to do one kind of work. The agent loads it only when the work comes up. That is the point of a skill: the person does not have to remember the guide exists. It suits a job someone does again and again in their own projects.

## A connector, for an agent that should check its work

A connector is an address an agent connects to that offers tools, using the Model Context Protocol. It is often called an MCP server. It is the way to give an agent something reading cannot: a check with a right answer, a calculation, a lookup. If your guide has no such tool, a connector adds little over the plain text.

## Behind all three: the playbook

The playbook is the agent's version of the guide. It has the same steps in the same order, each with what to do, the command to run and how to tell it worked. The skill and the connector both hand the agent these steps, so the three ways never disagree.

## What to do

Write the folder once and publish all three. Then test each way separately, because they do not score the same. [Agent setup](/agent-setup/) lists every way this guide can be connected.
