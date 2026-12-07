# Set the rails

## What is a rail?

Something an agent always does, or never does, while it follows the guide. Write each in `rails.yaml` with why it matters and the check that holds it. A rail with no check is a wish.

## What is left free?

Everything the rails do not hold. Write the main freedoms in `free`, so an agent knows where its own judgment is wanted: the words, the examples, the order of the questions.

## How tight should a rail be?

As tight as a mistake is costly. Anthropic's advice for skills is the same: exact instructions where there is only one safe way forward, and general direction where many paths lead to success.

## What can hold a rail?

Name it in the rail's `check`: a check the kit runs, a test in `evals.yaml`, a decision in `decisions/`, or the sandbox the guide is proven in.
