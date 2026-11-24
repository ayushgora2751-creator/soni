// Feature flags & Config
export const FEATURES = {
  googleAuth: false,
  pushNotifications: false,
  videoUpload: false,
  groupExperiences: false,
  aiPersonalization: true,
  darkMode: true,
  haptics: true,
} as const;

export const API_CONFIG = {
  supabaseUrl: process.env.EXPO_PUBLIC_SUPABASE_URL || 'https://demo.supabase.co',
  supabaseAnonKey: process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || 'demo-anon-key',
} as const;
