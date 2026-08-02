// Lucky Number Shuffle — Mini App theme tokens
// Palette: near-black base, warm gold as the primary accent (coins, prize pool,
// winning states), a single violet accent reserved for the "live" draw moment
// (countdown ring, primary CTA) so it reads as a deliberate spark, not noise.

export const colors = {
  // Base surfaces
  bg: '#0A0908',
  bgElevated: '#131109',
  surface: '#17150E',
  surfaceAlt: '#1E1B12',
  border: '#2B2718',

  // Gold system (brand / currency / winning)
  gold: '#F0B429',
  goldLight: '#FFD874',
  goldDark: '#9C6B08',
  goldSoft: 'rgba(240, 180, 41, 0.14)',

  // Violet system (live / action — used sparingly for the draw moment & primary CTA)
  violet: '#8B5CF6',
  violetLight: '#B69CFB',
  violetDark: '#5B32C9',

  // Feedback
  success: '#3ECF6B',
  danger: '#E85D5D',

  // Text
  text: '#F5F1E6',
  textMuted: '#A69C87',
  textFaint: '#6E6552',

  // Gradients (use as CSS custom properties, see globals.css)
  gradientGold: 'linear-gradient(135deg, #FFD874 0%, #F0B429 55%, #B8860B 100%)',
  gradientViolet: 'linear-gradient(135deg, #B69CFB 0%, #8B5CF6 60%, #5B32C9 100%)',
  gradientCard: 'linear-gradient(180deg, #1E1B12 0%, #17150E 100%)',
};

export const typography = {
  display: "'Fraunces', 'Georgia', serif", // logotype, big numbers, prize pool
  body: "'Inter', -apple-system, 'Segoe UI', sans-serif", // all UI copy
  mono: "'JetBrains Mono', 'SFMono-Regular', monospace", // balances, countdowns, IDs
};

export default colors;
