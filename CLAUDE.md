<!-- BEGIN:nextjs-agent-rules -->
 
# Next.js: ALWAYS read docs before coding
 
Before any Next.js work, find and read the relevant doc in `node_modules/next/dist/docs/`. Your training data is outdated — the docs are the source of truth.
 
<!-- END:nextjs-agent-rules -->

# Model selection for coding

Delegate all coding work to subagents (Agent tool) with an explicit `model` and `effort`. Pick both yourself based on task size:

| Task size | Examples | Model | Effort |
| --- | --- | --- | --- |
| Small | Typo fix, rename, one-line change, tweak a class/style, small config edit | Haiku 5.5 (`haiku`) | `low` (use `medium` if it touches more than one file) |
| Medium | New component, bug fix across a few files, refactor a feature, add a route/action | Sonnet 5.5 (`sonnet`) | `medium` |
| Large | Multi-feature changes, architecture refactors, tricky bugs, wide-reaching edits | Sonnet 5.5 (`sonnet`) | `high` (use `xhigh` only for genuinely hard problems) |

- Only ever use `haiku` or `sonnet`. Never use `opus`, `fable`, or any other model for coding.
- If unsure between two sizes, pick the larger one.
# Git commits

Never add a Co-Authored-By line or any Claude attribution to commits or PR descriptions.
