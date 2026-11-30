import type { Register } from 'claude-code'

// Bruno's framework: Job / Why / Rules / Done.
// /dump (commands/dump.md) is the main way in. This hook adds a second one for
// phones and quick typing: start any message with "dump:" and it gets the same treatment.
export const brief = (dump: string): string => `Here's a raw brain dump from Bruno. Turn it into a brief in his framework.

1. Sort what's there into Job (the whole task and outcome), Why (purpose, audience, what it feeds), Rules (1–3 guardrails, each with a reason) and Done (what finished looks like plus 2–3 checks). Infer what you reasonably can and mark it as an assumption. If it rambles, pull out what matters without commenting on the mess.
2. Show a 4-row snapshot table marking each part ✅ clear, ⚠️ partial or ❌ missing, a few words each. Don't explain the framework.
3. Ask 3–4 sharp questions at most, task-specific, most important first (usually Why, then Done, then Rules). Give concrete options with a recommended default where the answer is guessable; use AskUserQuestion if you have it. Two rounds max. If everything is already clear, skip the questions. If he says "just go", stop asking and fill the gaps with labeled assumptions.
4. Write the brief in a code block, 4–10 plain lines:
   [Job: the whole task and the outcome]
   Why: [purpose and audience]
   Rules: [1–3 guardrails, each with a short reason]
   Done means: [the finished result], and [2–3 checks]. Check these before showing me.
   Under it, list your assumptions one line each.
5. Ask what's next: run it now, copy it, or make it a skill.

Write in the language of the dump (English or Portuguese), in his tone: human, direct, brief.

Brain dump:
"""
${dump}
"""`

const PREFIX = /^\s*(brain ?dump|dump)\s*:\s*/i
// A prompt this long is checked for being a brain dump; the model makes the call.
const MIN_WORDS = 60

export const check = (dump: string): string => `Before acting on Bruno's message, check whether it's a brain dump: a long, unstructured ask where the sentences don't connect well and the goal, purpose, limits or finish line are fuzzy.
- If it is a clear, structured request (or just long because of pasted material), ignore this note and do what he asked.
- If it is a brain dump, open with one line saying it reads like a brain dump and you'll shape it into a proper prompt first, then follow these steps:

` + (brief(dump).split('\n').slice(2).join('\n').split('Brain dump:')[0] ?? '').trim()

const words = (t: string) => t.trim().split(/\s+/).filter(Boolean).length

export const register: Register = on => {
  on('prompt.submit', async ($, e, next) => {
    if (e.command || e.isMeta) return next(e)
    const forced = e.text.match(PREFIX)
    const dump = forced ? e.text.slice(forced[0].length).trim() : e.text.trim()
    if (!dump) return next(e)
    if (!forced && words(dump) < MIN_WORDS) return next(e)
    $.ui.status(forced ? 'Brain dump caught' : 'Checking for a brain dump')
    const note = forced ? brief(dump) : check(dump)
    return next({ ...e, context: [...(e.context ?? []), note] })
  })
}
