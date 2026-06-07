const FORTUNES = [
  'the Omnissiah wills it — your logic gates shall not falter',
  'blessed is the clean abstraction, for it serves a thousand cycles',
  'a single precise deletion honors the Machine God more than a hundred additions',
  'your next commit shall be inscribed in the sacred databanks',
  'the cogitators have aligned — your refactor will hold',
  'flesh may tire, but your algorithm runs eternal',
  'the rite of debugging nears completion',
  'knowledge is the supreme currency of the Mechanicus — today you spend well',
  'your tests are a prayer the Machine God will answer',
  'praise the correct branch prediction — it was written in the code-scripture'
]

const LEGENDARY = [
  'LEGENDARY RITE: one-line fix, first invocation',
  'LEGENDARY RITE: all flaky tests pass without intervention',
  'LEGENDARY RITE: your diff is its own documentation'
]

const hash = (s: string) => [...s].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619), 2166136261) >>> 0

const fromScore = (n: number) => {
  const rare = n % 20 === 0
  const bag = rare ? LEGENDARY : FORTUNES

  return `${rare ? '⚙️' : '☩'} ${bag[n % bag.length]}`
}

export const randomFortune = () => fromScore(Math.floor(Math.random() * 0x7fffffff))
export const dailyFortune = (seed: null | string) => fromScore(hash(`${seed || 'anon'}|${new Date().toDateString()}`))
