// Provider-Independent AI Service Layer with Curated Fallbacks
import { API_CONFIG } from '../../constants/config';

export interface AIGenerationOptions {
  feature: 'love-letter' | 'truth-or-dare' | 'daily-challenge' | 'date-idea' | 'compliment';
  params?: {
    mood?: string;
    partnerName?: string;
    customNote?: string;
  };
}

const FALLBACK_CONTENT = {
  'love-letter': (name = 'My Love', mood = 'romantic') =>
    `Dearest ${name},\n\nEvery day with you reminds me how beautiful it is to be known, understood, and cherished. You bring calm to my chaos and joy to my ordinary moments.\n\nThank you for walking this life beside me.\n\nWith all my heart,\nYour Partner`,

  'truth-or-dare': () => ({
    truth: "What is one dream for our future together that you haven't spoken aloud yet?",
    dare: "Look into my eyes for 60 seconds while holding both my hands in silence.",
  }),

  'daily-challenge': () =>
    "Write down three moments from this week where your partner did something small that made you feel cherished.",

  'date-idea': () =>
    "Sunset picnic with homemade treats, a soft blanket, and an acoustic playlist under the twilight sky.",

  'compliment': () =>
    "Your presence brings an instant sense of home wherever we are.",
};

export async function generateAIContent(options: AIGenerationOptions): Promise<string> {
  const { feature, params } = options;

  // If a live Supabase Edge Function is configured, call it securely
  if (API_CONFIG.supabaseUrl && !API_CONFIG.supabaseUrl.includes('demo.supabase.co')) {
    try {
      const response = await fetch(`${API_CONFIG.supabaseUrl}/functions/v1/ai-generate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${API_CONFIG.supabaseAnonKey}`,
        },
        body: JSON.stringify(options),
      });

      if (response.ok) {
        const data = await response.json();
        if (data.result) return data.result;
      }
    } catch {
      // Graceful degradation to curated response
    }
  }

  // Graceful offline fallback
  const fallback = FALLBACK_CONTENT[feature];
  if (typeof fallback === 'function') {
    const res = fallback(params?.partnerName, params?.mood);
    return typeof res === 'string' ? res : JSON.stringify(res);
  }

  return "Two hearts beating in harmony, growing closer each day.";
}
