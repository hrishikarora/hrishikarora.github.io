export interface Offer {
  slug: string
  cadence: string
  title: string
  description: string
  /** What the client actually walks away with. Keeps the card concrete,
      since no price is shown. */
  deliverable: string
  /** Draws the accent border. */
  featured?: boolean
}

/**
 * Every project is scoped and priced per enquiry, since the work varies a lot
 * by game, platform and how much already exists.
 */
export const offers: Offer[] = [
  {
    slug: 'custom-game',
    cadence: 'Scoped per game',
    title: 'A game built for you',
    description:
      'Your idea, built into a game for mobile or the web, in whichever engine suits it best. You get playable builds as I go, not one big reveal at the end.',
    deliverable: 'The finished game, its source and the builds, handed over to you',
    featured: true,
  },
  {
    slug: 'web-port',
    cadence: 'One-off',
    title: 'Web port and portal SDKs',
    description:
      'Your existing game running in the browser, with the Poki or CrazyGames SDK set up, ready for you to submit.',
    deliverable: 'A web build that loads fast, with the SDK wired in',
  },
  {
    slug: 'playable-ad',
    cadence: 'One-off',
    title: 'Playable ads',
    description:
      'A short, playable taste of your game or your brand idea, built to run inside the big ad networks.',
    deliverable: 'Playable ad files ready for the networks you run on',
  },
  {
    slug: 'live-game',
    cadence: 'One-off or monthly',
    title: 'Updates on a live game',
    description:
      'New features, retention systems and performance work on a game that’s already out. The same kind of work I did on Hexa Coin and Song Beat.',
    deliverable: 'Agreed features shipped to your players, or a ranked list of what’s costing you frames',
  },
]
