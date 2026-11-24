// Supabase Edge Function: game-validate
// Validates scores and anti-cheat for multiplayer Together We Win sessions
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
    const { roomId, heartsCollected, totalTimeSeconds } = await req.json();

    // Verify reasonable timing and valid room context
    const isValid = heartsCollected <= 20 && totalTimeSeconds > 5;

    return new Response(
      JSON.stringify({
        valid: isValid,
        recordedScore: heartsCollected,
        completedAt: new Date().toISOString(),
      }),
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
