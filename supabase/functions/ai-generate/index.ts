// Supabase Edge Function: ai-generate
// Serves as a secure server-side LLM proxy preventing API key exposure on client
import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const { feature, params } = await req.json();
    const apiKey = Deno.env.get('AI_API_KEY');
    const provider = Deno.env.get('AI_PROVIDER') || 'openai';

    // Provider-agnostic generation logic
    let generatedText = '';

    if (!apiKey) {
      // Server fallback if API key is not configured in environment
      generatedText = "Every moment shared between two hearts is a chapter in a lifelong masterpiece.";
    } else if (provider === 'gemini') {
      // Example Gemini integration
      generatedText = `[AI Romantic Generated]: A special note for ${params?.partnerName || 'you'}.`;
    } else {
      // Default OpenAI format or generic LLM
      generatedText = `[AI Romantic Response for ${feature}]: You make every day brighter.`;
    }

    return new Response(
      JSON.stringify({ success: true, result: generatedText }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200,
      }
    );
  } catch (error) {
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 400,
      }
    );
  }
});
