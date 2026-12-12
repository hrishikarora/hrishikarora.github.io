export interface FaqItem {
  question: string
  answer: string
}

/** The questions that come up most before a first conversation. */
export const faq: FaqItem[] = [
  {
    question: 'What do you need from me to quote?',
    answer:
      'The game or the idea, where it needs to run, and what you want done. A build, or a game you’d like it to feel like, helps a lot. I’ll come back with a fixed price and a scope in writing, usually within two days.',
  },
  {
    question: 'Which engine do you use?',
    answer:
      'Whichever suits the game. My studio work was in Unity, and I also build in Godot, Phaser and Three.js. Shove Off is plain JavaScript with no engine at all, since a small web puzzle didn’t need one.',
  },
  {
    question: 'Can you work inside our existing codebase and team?',
    answer:
      'That’s most of what I did at studios. Hexa Coin was a live codebase I joined after launch, working cross-team with the developer and the publisher. I work in Git, follow whatever branching and review process you already have, and I’d rather match your conventions than impose mine.',
  },
  {
    question: 'How quickly can you start?',
    answer:
      'I’m taking new work now, so usually within a week of the scope being agreed. Smaller jobs like a port or a playable ad can often start sooner.',
  },
  {
    question: 'What if the work takes longer than scoped?',
    answer:
      'Fixed price means the number you approve is the number you pay. If I underestimate the work, I absorb the difference. The only thing that changes the price is you changing the scope, and we’d agree that in writing first.',
  },
  {
    question: 'How does payment work?',
    answer:
      'Half up front, half on delivery for one-off work. Monthly work is invoiced monthly in advance. I can invoice in INR or USD, whichever suits your finance team.',
  },
  {
    question: 'Do you sign NDAs?',
    answer:
      'Yes, and I’ve worked under one before. Send yours over and I’ll sign it before we get into specifics. If the work can’t be shown publicly at all, say so early and I’ll price it accordingly.',
  },
  {
    question: 'Will the timezone be a problem?',
    answer:
      'I’m on IST, but I don’t expect you to work around that. I shift my hours to hold a few hours of real overlap with your day, wherever you are. For urgent production problems on a live game I’ll make myself available outside those hours where I reasonably can, though it’s not a 24/7 on-call arrangement. Outside that I work async and send written updates.',
  },
]
