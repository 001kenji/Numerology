// Route + SEO metadata for every section of the site.
// `path` becomes the actual URL (e.g. /know-yourself), and `title`/`description`
// are injected into <title> and <meta name="description"> whenever that route
// is active — this is what shows up in Google search results, so keep these
// specific and keyword-rich rather than generic.

export const SITE_NAME = 'Glynis Has Your Number'
export const SITE_TAGLINE = 'Numerology Portal'
// IMPORTANT: replace with your real deployed domain once you have one
// (e.g. https://glynishasyournumber.netlify.app or your own custom domain).
// This is used to build the sitemap, canonical URLs, and Open Graph tags.
export const SITE_URL = 'https://glynishasyournumber.netlify.app'

export const routes = [
  {
    path: '',
    id: 'home',
    title: `${SITE_NAME} — Free Numerology Calculator & Numbers Reading`,
    description:
      'Discover your complete Pythagorean numerology chart for free — Life Path, Soul, Personality, and Power Name numbers, lucky numbers, love compatibility, and more, based on the book Glynis Has Your Number.',
  },
  {
    path: 'know-yourself',
    id: 'know-yourself',
    title: 'Know Yourself — Life Path, Soul & Personality Number Calculator',
    description:
      'Enter your name and birthdate to reveal your Life Path, Soul, Personality, Power Name, Birth Day, and Attitude numbers — your complete numerology chart, explained in detail.',
  },
  {
    path: 'lucky-numbers',
    id: 'lucky-numbers',
    title: 'Lucky Numbers Calculator — Find Your Luckiest Days & Numbers',
    description:
      'Find your personal lucky numbers, luckiest days of the month, best day of the week, power color, and power stone based on your Life Path Number.',
  },
  {
    path: 'compatibility',
    id: 'compatibility',
    title: 'Love Compatibility by Numerology — Life Path Match Calculator',
    description:
      'Check numerology compatibility between two people by Life Path Number — see if you are a Natural Match, Compatible, or facing a Challenge, with detailed reasons for every pairing.',
  },
  {
    path: 'name-analyzer',
    id: 'name-analyzer',
    title: 'Name Numerology Analyzer — Business, Baby & Brand Names',
    description:
      'Analyze the numerological vibration of any name — perfect for naming a business, choosing a baby name, or considering a personal rebrand.',
  },
  {
    path: 'personal-year',
    id: 'personal-year',
    title: 'Personal Year Number Calculator — Your 9-Year Numerology Cycle',
    description:
      'Discover which Personal Year (1 through 9) you are living through right now, what it means, and what to focus on this year according to numerology.',
  },
  {
    path: 'career-guide',
    id: 'career-guide',
    title: 'Numerology Career Guide — Best Careers for Your Life Path Number',
    description:
      'Find the careers, work environments, and money mindset that align with your Life Path Number, plus what to avoid in the workplace.',
  },
  {
    path: 'intensity-number',
    id: 'intensity-number',
    title: 'Intensity Number Calculator — Your Hidden Numerology Agenda',
    description:
      'Find your Intensity Number — the number that appears most often in your name — and uncover the hidden agenda driving your personality.',
  },
  {
    path: 'daily-guide',
    id: 'daily-guide',
    title: 'Living Each Day by the Numbers — 31-Day Numerology Calendar',
    description:
      'Look up the numerology energy of any day of the month, 1 through 31, plus what each Personal Month means for you.',
  },
  {
    path: 'location-numbers',
    id: 'location-numbers',
    title: 'Address, Phone & Hotel Room Numerology Calculator',
    description:
      'Discover the numerology vibration of your home address, phone number, hotel room, or place of residence — and how it compares to your Life Path Number.',
  },
  {
    path: 'glossary',
    id: 'glossary',
    title: 'Numerology Glossary — What Every Number & Term Means',
    description:
      'New to numerology? Learn exactly what Life Path, Soul Number, Personality Number, Master Numbers, and every other term in numerology actually means.',
  },
]

export function getRouteById(id) {
  return routes.find(r => r.id === id) || routes[0]
}

export function getRouteByPath(path) {
  const clean = (path || '').replace(/^\/+/, '')
  return routes.find(r => r.path === clean) || routes[0]
}
