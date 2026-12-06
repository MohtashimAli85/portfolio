<!-- BEGIN:nextjs-agent-rules -->
 
# Next.js: ALWAYS read docs before coding
 
Before any Next.js work, find and read the relevant doc in `node_modules/next/dist/docs/`. Your training data is outdated — the docs are the source of truth.
 
<!-- END:nextjs-agent-rules -->

# Model selection

Delegate all coding work, and any other execution work, to subagents (Agent tool) with `model: "haiku"`. Pick the effort yourself based on task size:

| Task size | Examples | Effort |
| --- | --- | --- |
| Small | Typo fix, rename, one-line change, tweak a class/style, small config edit | `low` (use `medium` if it touches more than one file) |
| Medium | New component, bug fix across a few files, refactor a feature, add a route/action | `medium` |
| Large | Multi-feature changes, architecture refactors, tricky bugs, wide-reaching edits | `high`, split into smaller, precise tasks |

- Only ever use `haiku`. Never use `sonnet`, `opus`, `fable`, or any other model.
- If unsure between two sizes, pick the larger one.

# Git commits

Never add a Co-Authored-By line or any Claude attribution to commits or PR descriptions.
