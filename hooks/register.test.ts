import { expect, test } from 'claude-code/testing'

test('"dump:" adds the framework brief beside the prompt', async ($, on) => {
  const got: any[] = []
  on('prompt.submit', (_, e) => { got.push(e); return { text: e.text } })
  await $.prompt.submit({ text: 'dump: site for my tia, cheap, by friday', wait: false, origin: { kind: 'composer' } })
  expect(got.length).toBe(1)
  expect(got[0]!.text).toBe('dump: site for my tia, cheap, by friday')
  expect(got[0]!.context?.join('\n')).toContain('site for my tia, cheap, by friday')
  expect(got[0]!.context?.join('\n')).toContain('Done means:')
})

test('normal prompts pass through untouched', async ($, on) => {
  const got: any[] = []
  on('prompt.submit', (_, e) => { got.push(e); return { text: e.text } })
  await $.prompt.submit({ text: 'what is the dump truck capacity?', wait: false, origin: { kind: 'composer' } })
  expect(got[0]!.context).toBeUndefined()
})

test('a long rambling prompt gets the brain-dump check', async ($, on) => {
  const got: any[] = []
  on('prompt.submit', (_, e) => { got.push(e); return { text: e.text } })
  const ramble = Array(70).fill('so like I want').join(' ')
  await $.prompt.submit({ text: ramble, wait: false, origin: { kind: 'composer' } })
  expect(got[0]!.context?.join('\n')).toContain('check whether it')
  expect(got[0]!.context?.join('\n')).toContain('Done means:')
})
