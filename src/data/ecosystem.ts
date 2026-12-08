export interface AppFeature {
  id: string;
  label: string;
  title: string;
  description: string;
  highlights: string[];
  metricLabel: string;
  metricValue: string;
}

export interface EcosystemApp {
  id: string;
  name: string;
  tagline: string;
  description: string;
  status: 'live' | 'coming-soon';
  platforms: string[];
  accent: 'teal' | 'amber' | 'violet' | 'emerald';
  webUrl?: string;
  features: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  date: string;
  excerpt: string;
  body: string[];
}

export const BRAND = {
  name: 'Loving That Life',
  domain: 'lovingthatlife.com',
  email: 'hello@lovingthatlife.com',
  tagline: 'One ecosystem of apps designed to help you live healthier, spend smarter, and feel better — every single day.',
  heroBadge: 'Your life. Upgraded.',
  heroTitleLine1: 'Live the Life',
  heroTitleLine2: 'You Love',
  heroSubtitle:
    'Thoughtfully designed lifestyle apps that help you eat better, build lasting habits, and feel your best — every single day.',
  healthTrackerWebUrl: 'https://health-track-515416.web.app',
} as const;

export const HEALTH_TRACKER_FEATURES: AppFeature[] = [
  {
    id: 'nutrition',
    label: 'Indian Food & AI Photo',
    title: 'Log home cooking in seconds',
    description:
      'Search 650+ raw ingredients and 350+ Indian dishes — dal, roti, sabzi, biryani — or snap a meal photo for an AI breakdown you review before saving.',
    highlights: [
      'Ingredient-backed dish estimates, never black-box guesses',
      '3 free AI meal photo analyses every day',
      'Custom meal templates & container presets',
    ],
    metricLabel: 'Today logged',
    metricValue: '1,420 kcal · 72g protein',
  },
  {
    id: 'wellness',
    label: 'Water, Digestion & Workouts',
    title: 'Your daily wellness dashboard',
    description:
      'Track hydration with quick-add containers, log workouts and weight trends, and keep private encrypted digestion notes — all offline-first.',
    highlights: [
      'Works offline on Android and syncs seamlessly to Web',
      'Digestion notes encrypted at rest (AES-256-GCM)',
      'Personalised daily Health Score (0–100)',
    ],
    metricLabel: 'Hydration target',
    metricValue: '1,850 / 3,050 ml',
  },
  {
    id: 'cycle',
    label: 'Period Calendar',
    title: 'Private cycle tracking & pattern flags',
    description:
      'Opt-in period calendar with predictions from your recent cycles, symptom logging, and descriptive pattern flags — completely excluded from social sharing.',
    highlights: [
      'Predictions based on median of your last 6 cycles',
      'Flags irregular patterns worth discussing with a doctor',
      'Never shared with Circles, rankings, or Overview',
    ],
    metricLabel: 'Privacy mode',
    metricValue: 'Private by default',
  },
  {
    id: 'circles',
    label: 'Circles & Rankings',
    title: 'Compare progress on your terms',
    description:
      'Join small private Circles with family or friends via invite code and choose metric by metric what you share — or opt into anonymous leaderboards.',
    highlights: [
      'Up to 12 people per Circle with revocable consent',
      'Shows first name & last initial only',
      'Optional anonymous aliases on weekly boards',
    ],
    metricLabel: 'Health Score',
    metricValue: '86 / 100 · Top 15%',
  },
];

export const ECOSYSTEM_APPS: EcosystemApp[] = [
  {
    id: 'health-tracker',
    name: 'Health Tracker',
    tagline: 'Calorie, water & period tracker that understands Indian home cooking.',
    description:
      'Our flagship daily wellness app with offline-first Android support, responsive web sync, AI meal photo analysis, hydration tracking, private period calendar, and Circles.',
    status: 'live',
    platforms: ['Web App', 'Android'],
    accent: 'teal',
    webUrl: 'https://health-track-515416.web.app',
    features: ['350+ Indian dishes & AI photo logging', 'Offline-first Android + Web sync', 'Free tier + ₹99/mo Premium'],
  },
  {
    id: 'calorie-counter',
    name: 'Calorie Counter',
    tagline: 'Focused macro & portion logging built for quick daily check-ins.',
    description:
      'A streamlined companion powered by our verified Indian & global ingredient database for fast meal scanning and macro targets.',
    status: 'coming-soon',
    platforms: ['Android', 'iOS', 'Web'],
    accent: 'emerald',
    features: ['Instant macro & protein breakdown', 'Homemade dish portion calculator', 'Zero ad clutter'],
  },
  {
    id: 'expense-tracker',
    name: 'Expense Tracker',
    tagline: 'Spend smarter with calm, clutter-free daily expense awareness.',
    description:
      'Track UPI spends, monthly budgets, and recurring bills without connecting noisy bank scrapers or seeing intrusive loan ads.',
    status: 'coming-soon',
    platforms: ['Android', 'iOS', 'Web'],
    accent: 'amber',
    features: ['1-tap daily expense logging', 'Monthly category caps', 'Private offline-first ledger'],
  },
  {
    id: 'balance-tracker',
    name: 'Balance Tracker',
    tagline: 'Habits, mood, sleep & screen balance in one calm daily rhythm.',
    description:
      'Connect how you sleep, move, and spend your focus so every day feels intentional instead of reactive.',
    status: 'coming-soon',
    platforms: ['Android', 'iOS'],
    accent: 'violet',
    features: ['Daily energy & mood check-ins', 'Gentle habit streaks', 'Weekly reflection prompts'],
  },
];

export const METRICS = [
  { target: 1, suffix: '', label: 'App', isInfinity: false },
  { target: 1, suffix: '', label: 'Ecosystem', isInfinity: false },
  { target: 0, suffix: '', label: 'Better decisions', isInfinity: true },
] as const;

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'why-indian-home-cooking-needs-better-nutrition-math',
    title: 'Why Indian Home Cooking Needs Transparent Nutrition Maths',
    category: 'Health Tracker',
    readTime: '4 min read',
    date: 'December 2026',
    excerpt:
      'Most calorie apps guess wildly at dal, roti, and sabzi. Here is how ingredient-level totals make everyday logging trustworthy.',
    body: [
      'When you log homemade rajma chawal or two phulkas with ghee, generic databases often pull inconsistent restaurant entries or US-centric portion sizes.',
      'Inside Health Tracker, dish estimates start from raw ingredients and verified staples (650+ filtered everyday ingredients and 350+ curated Indian dishes) so you can see exactly which ingredient contributed what.',
      'Even when you snap a meal photo, you review every item and portion before anything hits your diary — giving you clarity without guesswork.',
    ],
  },
  {
    slug: 'designing-calm-offline-first-lifestyle-apps',
    title: 'Designing Calm, Offline-First Lifestyle Software',
    category: 'Philosophy',
    readTime: '3 min read',
    date: 'November 2026',
    excerpt:
      'Your daily tools should load instantly on a patchy train connection, respect your privacy, and never nag you with dark patterns.',
    body: [
      'Loving That Life started from a simple frustration: modern lifestyle apps feel bloated, ad-heavy, and fragile without constant internet.',
      'Every app in our ecosystem is built around three principles: offline-first speed, strict data minimisation, and calm visual clarity.',
      'Whether you are logging a glass of water or checking your weekly Health Score, the software gets out of your way so you can focus on living well.',
    ],
  },
  {
    slug: 'privacy-first-circles-and-period-tracking',
    title: 'Private by Design: Circles Consent & Sensitive Health Data',
    category: 'Privacy',
    readTime: '5 min read',
    date: 'November 2026',
    excerpt:
      'Social motivation works only when you control every metric you share — and sensitive logs never leave your private space.',
    body: [
      'In Health Tracker Circles, nothing is shared by default. You decide metric by metric whether a family group can see your water intake, workouts, or Health Score.',
      'Sensitive logs like digestion notes (encrypted at rest) and the optional Period Calendar are architecturally excluded from Circles, rankings, and shared summaries.',
      'Good lifestyle software earns trust every day by keeping your personal data strictly yours.',
    ],
  },
];
