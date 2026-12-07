# Return fixable errors

## What should a tool do when a call goes wrong?

Return an ordinary result that says what was wrong and what to try next, and mark it with `isError: true`. The agent reads the words, corrects the call and tries again. The specification keeps this apart from a protocol error, which is for a request that is broken, such as one that names an unknown tool.

```ts
return {
    content: [{ type: 'text', text: 'There is no note 12. Call list-notes to see the numbers.' }],
    isError: true
};
```

## What makes an error fixable?

It names what was wrong and the next call to make. "Not found" gives the agent nothing to do. "There is no note 12. Call list-notes to see the numbers." tells it the next step.

Write the message for the agent, in full sentences. Leave out anything private, such as a file path on your server.
