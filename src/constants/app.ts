// Application Constants — Configurable App Name & Presets
export const APP_CONFIG = {
  name: process.env.EXPO_PUBLIC_APP_NAME || 'Two Hearts, One World',
  shortName: 'Two Hearts',
  tagline: 'Two hearts, one little universe.',
  taglines: [
    'Two hearts, one little universe.',
    'Every moment is better together.',
    'Where love lives digitally.',
    'Your private world of love.',
    'Together, always.',
  ],
  version: '1.0.0',
  inviteCodeLength: 8,
  inviteCodeExpiry: 24 * 60 * 60 * 1000, // 24 hours in ms
  maxMemoryUploadSize: 10 * 1024 * 1024,  // 10MB
  maxPhotoCount: 500,
  aiRateLimit: 20, // requests per hour
  dailyChallengeHour: 8, // 8 AM local time
} as const;

export const GAME_CONFIG = {
  truthOrDare: {
    categories: ['romantic', 'funny', 'deep', 'random'] as const,
    maxCustomQuestions: 50,
  },
  wouldYouRather: {
    revealDelay: 1500,
  },
  compatibilityQuiz: {
    questionCount: 10,
    maxScore: 100,
  },
  rapidFire: {
    timeLimit: 12, // seconds
    questionCount: 8,
  },
  togetherWeWin: {
    modes: ['heart-connection', 'two-sides', 'love-puzzle', 'collect-hearts'] as const,
    heartTarget: 10,
    syncInterval: 50, // ms
  },
} as const;
