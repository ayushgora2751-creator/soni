-- Migration 00002: Row Level Security Policies
-- Ensures complete isolation between couples

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.couples ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.couple_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.couple_invitations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.game_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.game_answers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.multiplayer_rooms ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.memories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.memory_albums ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.love_letters ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.virtual_gifts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.daily_challenges ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.challenge_completions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.shared_wishlists ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ai_generations ENABLE ROW LEVEL SECURITY;

-- Helper function to check if auth user belongs to a couple
CREATE OR REPLACE FUNCTION public.is_member_of_couple(cid UUID)
RETURNS BOOLEAN AS $$
BEGIN
    RETURN EXISTS (
        SELECT 1 FROM public.couple_members
        WHERE couple_id = cid AND user_id = auth.uid()
    );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Profiles: Users can view their own profile and their partner's profile
CREATE POLICY "profiles_select_own_or_partner" ON public.profiles
    FOR SELECT USING (
        id = auth.uid() OR
        id IN (
            SELECT cm2.user_id FROM public.couple_members cm1
            JOIN public.couple_members cm2 ON cm1.couple_id = cm2.couple_id
            WHERE cm1.user_id = auth.uid()
        )
    );

CREATE POLICY "profiles_update_own" ON public.profiles
    FOR UPDATE USING (id = auth.uid());

CREATE POLICY "profiles_insert_own" ON public.profiles
    FOR INSERT WITH CHECK (id = auth.uid());

-- Couples: Only members can view and update their couple
CREATE POLICY "couples_member_access" ON public.couples
    FOR ALL USING (public.is_member_of_couple(id));

-- Couple Members: View membership of own couple
CREATE POLICY "couple_members_select" ON public.couple_members
    FOR SELECT USING (public.is_member_of_couple(couple_id));

CREATE POLICY "couple_members_insert" ON public.couple_members
    FOR INSERT WITH CHECK (user_id = auth.uid());

-- Couple Invitations: Creator can manage; invitee can select by code
CREATE POLICY "couple_invitations_creator" ON public.couple_invitations
    FOR ALL USING (inviter_id = auth.uid());

CREATE POLICY "couple_invitations_code_read" ON public.couple_invitations
    FOR SELECT USING (status = 'pending' AND expires_at > NOW());

-- Couple scoped tables (Memories, Letters, Games, Gifts, Challenges, Wishlist)
CREATE POLICY "memories_couple_access" ON public.memories
    FOR ALL USING (public.is_member_of_couple(couple_id));

CREATE POLICY "memory_albums_couple_access" ON public.memory_albums
    FOR ALL USING (public.is_member_of_couple(couple_id));

CREATE POLICY "love_letters_couple_access" ON public.love_letters
    FOR ALL USING (public.is_member_of_couple(couple_id));

CREATE POLICY "virtual_gifts_couple_access" ON public.virtual_gifts
    FOR ALL USING (public.is_member_of_couple(couple_id));

CREATE POLICY "game_sessions_couple_access" ON public.game_sessions
    FOR ALL USING (public.is_member_of_couple(couple_id));

CREATE POLICY "game_answers_couple_access" ON public.game_answers
    FOR ALL USING (
        session_id IN (
            SELECT id FROM public.game_sessions WHERE public.is_member_of_couple(couple_id)
        )
    );

CREATE POLICY "multiplayer_rooms_couple_access" ON public.multiplayer_rooms
    FOR ALL USING (public.is_member_of_couple(couple_id));

CREATE POLICY "daily_challenges_couple_access" ON public.daily_challenges
    FOR ALL USING (public.is_member_of_couple(couple_id));

CREATE POLICY "challenge_completions_couple_access" ON public.challenge_completions
    FOR ALL USING (public.is_member_of_couple(couple_id));

CREATE POLICY "shared_wishlists_couple_access" ON public.shared_wishlists
    FOR ALL USING (public.is_member_of_couple(couple_id));

CREATE POLICY "notifications_user_access" ON public.notifications
    FOR ALL USING (user_id = auth.uid());

CREATE POLICY "ai_generations_user_access" ON public.ai_generations
    FOR ALL USING (user_id = auth.uid());
