# Take the fingerprint

## How do I take it?

Read the page once and hash the exact bytes that came back:

```sh
curl -sL https://llmstxt.org/index.md | shasum -a 256
```

Write the code it prints in `sources.yaml`, beside the address and the moment you read it.

## What if the page changes?

Read it again and compare the two codes. When they differ, read again every sentence that rests on the page.
