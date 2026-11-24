// Shared TypeScript Types
export type UUID = string;

export interface BaseEntity {
  id: UUID;
  created_at: string;
  updated_at?: string;
}

export interface Profile extends BaseEntity {
  user_id: UUID;
  display_name: string;
  nickname?: string;
  avatar_url?: string;
  birthday?: string;
  anniversary?: string;
  preferences?: UserPreferences;
}

export interface Couple extends BaseEntity {
  name?: string;
  anniversary?: string;
  status: 'active' | 'inactive' | 'archived';
}

export interface CoupleMember {
  id: UUID;
  couple_id: UUID;
  user_id: UUID;
  role: 'creator' | 'partner';
  joined_at: string;
}

export interface CoupleInvitation extends BaseEntity {
  couple_id: UUID;
  inviter_id: UUID;
  code: string;
  status: 'pending' | 'accepted' | 'expired' | 'revoked';
  expires_at: string;
}

export interface UserPreferences {
  theme?: 'light' | 'dark' | 'system';
  communication_style?: 'sweet' | 'playful' | 'deep' | 'casual';
  notifications?: {
    love_letters?: boolean;
    game_invites?: boolean;
    daily_challenges?: boolean;
    memories?: boolean;
    virtual_gifts?: boolean;
    partner_activity?: boolean;
  };
}

export interface DailyChallenge extends BaseEntity {
  couple_id: UUID;
  challenge_date: string;
  title: string;
  description: string;
  category?: string;
}

export interface ChallengeCompletion extends BaseEntity {
  challenge_id: UUID;
  couple_id: UUID;
  user_id: UUID;
  response?: string;
  completed_at: string;
}

export interface Memory extends BaseEntity {
  couple_id: UUID;
  user_id: UUID;
  media_url: string;
  media_type: 'image' | 'video';
  caption?: string;
  location?: string;
  memory_date: string;
  is_favorite: boolean;
  album_id?: UUID;
}

export interface MemoryAlbum extends BaseEntity {
  couple_id: UUID;
  name: string;
  description?: string;
  cover_url?: string;
}

export type LoveLetterMood =
  | 'sweet'
  | 'emotional'
  | 'romantic'
  | 'playful'
  | 'deep'
  | 'apologetic'
  | 'anniversary'
  | 'birthday';

export interface LoveLetter extends BaseEntity {
  couple_id: UUID;
  sender_id: UUID;
  recipient_id: UUID;
  content: string;
  mood: LoveLetterMood;
  is_read: boolean;
  read_at?: string;
  is_ai_generated: boolean;
}

export type VirtualGiftType =
  | 'rose'
  | 'heart'
  | 'teddy_bear'
  | 'star'
  | 'chocolate'
  | 'ring'
  | 'bouquet'
  | 'cake';

export interface VirtualGift extends BaseEntity {
  couple_id: UUID;
  sender_id: UUID;
  recipient_id: UUID;
  gift_type: VirtualGiftType;
  message?: string;
  is_opened: boolean;
  opened_at?: string;
}

export interface SharedWishlistItem extends BaseEntity {
  couple_id: UUID;
  created_by: UUID;
  title: string;
  category: 'date_night' | 'travel' | 'gift' | 'milestone';
  target_date?: string;
  is_completed: boolean;
}

export interface NotificationItem extends BaseEntity {
  user_id: UUID;
  couple_id?: UUID;
  type: 'love_letter' | 'game_invite' | 'daily_challenge' | 'memory_upload' | 'virtual_gift' | 'partner_joined' | 'heart_tap';
  title: string;
  body: string;
  data?: Record<string, unknown>;
  is_read: boolean;
}
