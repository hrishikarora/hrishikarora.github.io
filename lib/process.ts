export interface ProcessStep {
  step: string
  title: string
  detail: string
}

/** What happens between a first email and work starting. */
export const process: ProcessStep[] = [
  {
    step: '01',
    title: 'Tell me about the game',
    detail:
      'The idea or the game you already have, where it needs to run, and what you want done. A build or a game you’d like it to feel like helps.',
  },
  {
    step: '02',
    title: 'I scope it',
    detail:
      'You get a fixed scope and a fixed price in writing, usually within two days. Nothing starts until you approve it.',
  },
  {
    step: '03',
    title: 'I build it',
    detail:
      'You get playable builds as I go, and written updates so you never have to chase me. If you have a repo and a team, I work inside them.',
  },
  {
    step: '04',
    title: 'You get the game',
    detail:
      'The build, the source and a proper handover, so it’s yours to ship, change and keep.',
  },
]
