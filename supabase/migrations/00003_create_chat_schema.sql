-- Migration 00003: Real-time Messages & Reactions Schema with RLS
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Message type enum equivalent check
-- Types: 'text', 'image', 'video', 'voice', 'love_pop', 'game_invite', 'gift', 'letter', 'call_record'

CREATE TABLE IF NOT EXISTS public.messages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    couple_id UUID NOT NULL REFERENCES public.couples(id) ON DELETE CASCADE,
    sender_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    message_type TEXT NOT NULL DEFAULT 'text' CHECK (
        message_type IN ('text', 'image', 'video', 'voice', 'love_pop', 'game_invite', 'gift', 'letter', 'call_record')
    ),
    content TEXT,
    media_url TEXT,
    media_duration INT, -- in seconds for voice/video
    metadata JSONB DEFAULT '{}'::jsonb, -- custom payload (e.g. game ID, love_pop animation type, call duration)
    status TEXT NOT NULL DEFAULT 'sent' CHECK (status IN ('sending', 'sent', 'delivered', 'read')),
    reply_to_id UUID REFERENCES public.messages(id) ON DELETE SET NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Index for speedy couple chat querying
CREATE INDEX IF NOT EXISTS idx_messages_couple_created ON public.messages(couple_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_messages_sender ON public.messages(sender_id);

-- Message Reactions table
CREATE TABLE IF NOT EXISTS public.message_reactions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    message_id UUID NOT NULL REFERENCES public.messages(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    reaction TEXT NOT NULL, -- '💖', '😘', '😍', '🔥', '✨', '🥺'
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE(message_id, user_id, reaction)
);

CREATE INDEX IF NOT EXISTS idx_message_reactions_message ON public.message_reactions(message_id);

-- Enable Row Level Security (RLS)
ALTER TABLE public.messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.message_reactions ENABLE ROW LEVEL SECURITY;

-- Helper function: Check if current auth user is member of a given couple
CREATE OR REPLACE FUNCTION public.is_couple_member(check_couple_id UUID)
RETURNS BOOLEAN AS $$
BEGIN
    RETURN EXISTS (
        SELECT 1 FROM public.couple_members
        WHERE couple_id = check_couple_id
          AND user_id = auth.uid()
    );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- RLS Policies for Messages:
-- 1. SELECT: Users can only read messages belonging to their active couple
CREATE POLICY "Users can read messages in their couple"
    ON public.messages FOR SELECT
    USING (public.is_couple_member(couple_id));

-- 2. INSERT: Users can only send messages into their couple, as themselves
CREATE POLICY "Users can insert messages into their couple"
    ON public.messages FOR INSERT
    WITH CHECK (
        public.is_couple_member(couple_id)
        AND sender_id = auth.uid()
    );

-- 3. UPDATE: Users can update status (e.g. mark read) or edit their own messages
CREATE POLICY "Users can update messages in their couple"
    ON public.messages FOR UPDATE
    USING (public.is_couple_member(couple_id))
    WITH CHECK (public.is_couple_member(couple_id));

-- 4. DELETE: Users can delete their own messages
CREATE POLICY "Users can delete their own messages"
    ON public.messages FOR DELETE
    USING (sender_id = auth.uid());

-- RLS Policies for Message Reactions:
CREATE POLICY "Users can read reactions in their couple"
    ON public.message_reactions FOR SELECT
    USING (
        EXISTS (
            SELECT 1 FROM public.messages m
            WHERE m.id = message_reactions.message_id
              AND public.is_couple_member(m.couple_id)
        )
    );

CREATE POLICY "Users can add reactions in their couple"
    ON public.message_reactions FOR INSERT
    WITH CHECK (
        user_id = auth.uid()
        AND EXISTS (
            SELECT 1 FROM public.messages m
            WHERE m.id = message_reactions.message_id
              AND public.is_couple_member(m.couple_id)
        )
    );

CREATE POLICY "Users can delete their own reactions"
    ON public.message_reactions FOR DELETE
    USING (user_id = auth.uid());

-- Enable Realtime for Messages and Reactions
ALTER PUBLICATION supabase_realtime ADD TABLE public.messages;
ALTER PUBLICATION supabase_realtime ADD TABLE public.message_reactions;
