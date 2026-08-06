// Lucky Number Shuffle — Admin Panel theme tokens
// Shares the product's brand system with the Mini App (near-black base, warm
// gold as the primary accent, violet reserved for "live" states) so staff
// recognize it as the same platform, adapted here for dense, desktop
// data-work: tables, filters, and reports rather than tap targets.

export const colors = {
  bg: '#0A0908',
  bgElevated: '#131109',
  surface: '#17150E',
  surfaceAlt: '#1E1B12',
  border: '#2B2718',
  borderStrong: '#3A3420',

  gold: '#F0B429',
  goldLight: '#FFD874',
  goldDark: '#9C6B08',
  goldSoft: 'rgba(240, 180, 41, 0.14)',

  violet: '#8B5CF6',
  violetLight: '#B69CFB',
  violetDark: '#5B32C9',
  violetSoft: 'rgba(139, 92, 246, 0.14)',

  success: '#3ECF6B',
  successSoft: 'rgba(62, 207, 107, 0.14)',
  danger: '#E85D5D',
  dangerSoft: 'rgba(232, 93, 93, 0.14)',
  warning: '#E8A33D',
  warningSoft: 'rgba(232, 163, 61, 0.14)',

  text: '#F5F1E6',
  textMuted: '#A69C87',
  textFaint: '#6E6552',

  gradientGold: 'linear-gradient(135deg, #FFD874 0%, #F0B429 55%, #B8860B 100%)',
  gradientViolet: 'linear-gradient(135deg, #B69CFB 0%, #8B5CF6 60%, #5B32C9 100%)',
};

export const statusColors = {
  WAITING: { fg: '#B69CFB', bg: 'rgba(139, 92, 246, 0.14)' },
  RUNNING: { fg: '#3ECF6B', bg: 'rgba(62, 207, 107, 0.14)' },
  SHUFFLING: { fg: '#FFD874', bg: 'rgba(240, 180, 41, 0.14)' },
  COMPLETED: { fg: '#A69C87', bg: 'rgba(166, 156, 135, 0.12)' },
  CANCELLED: { fg: '#E85D5D', bg: 'rgba(232, 93, 93, 0.14)' },
  ACTIVE: { fg: '#3ECF6B', bg: 'rgba(62, 207, 107, 0.14)' },
  SUSPENDED: { fg: '#E85D5D', bg: 'rgba(232, 93, 93, 0.14)' },
  UNVERIFIED: { fg: '#A69C87', bg: 'rgba(166, 156, 135, 0.12)' },
  PENDING: { fg: '#FFD874', bg: 'rgba(240, 180, 41, 0.14)' },
  VERIFIED: { fg: '#3ECF6B', bg: 'rgba(62, 207, 107, 0.14)' },
  REJECTED: { fg: '#E85D5D', bg: 'rgba(232, 93, 93, 0.14)' },
};

export const typography = {
  display: "'Fraunces', 'Georgia', serif",
  body: "'Inter', -apple-system, 'Segoe UI', sans-serif",
  mono: "'JetBrains Mono', 'SFMono-Regular', monospace",
};

export default colors;
