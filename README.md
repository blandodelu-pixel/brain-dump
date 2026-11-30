# brain-dump

Catches Bruno's brain dumps and turns them into a prompt Claude can run well.

- Type a long, rambling message (60+ words) and Claude first checks if it's a brain dump. If it is, it says so, shows a Job / Why / Rules / Done snapshot, asks 3–4 sharp questions, then writes a clean prompt in a code block with its assumptions listed. Clear requests pass straight through.
- Force it any time with `dump: ...` at the start of a message, or `/dump ...`.

## Install

At the prompt of a Claude Code terminal session:

```
/plugin install brain-dump --marketplace blandodelu-pixel/brain-dump
```

From a shell: `claude plugin install brain-dump --marketplace blandodelu-pixel/brain-dump`

In the desktop app: click + next to the prompt box, then Plugins, Add marketplace with `blandodelu-pixel/brain-dump`, then Add plugin.

The repository is private, so your machine needs a git credential for github.com (an SSH key, or `gh auth login` then `gh auth setup-git`).
