# Help agents find it

## Where should the address be written?

On a page of your own site, with the line each client needs beside it. A person copies one line and the connector is added. Say on that page what the tools do and whether there is sign-in.

## How does an agent find it on your site?

Through `llms.txt`, a Markdown file on your site that lists links for agents to read. Add a link to your connector there, with a few words on what it offers. It is a proposal, not a standard.

## Is there a public list of servers?

Yes, the MCP Registry, which is still in preview. You describe your server in a file named `server.json`, with its address under `remotes`, and publish it with the `mcp-publisher` command. The registry keeps a description of your server, not its code. The address must be public.
