# Functional & Technical Requirements

## 1. Chat & Messaging Core (Central Priority)
- **1-to-1 Private Conversation**: Direct channel tied to `couple_id`.
- **Real-Time Engine**: Supabase Realtime channel subscription listening to `INSERT`, `UPDATE`, `DELETE` on `messages` table + `presence` for online status and typing indicators.
- **Message Types**:
  - `text`: Formatted text with timestamp, status (sending, sent, delivered, read), sender attribution.
  - `image`: Thumbnail preview, tap to full-screen viewer, caption support.
  - `video`: Video playback with play/pause controls.
  - `voice`: Audio waveform / duration preview, play/pause scrubber.
  - `love_pop`: Animated interactive love pops (Kiss Burst, Heart Shower, Love Bomb) that trigger full-screen animations when received or tapped.
  - `game_invite`: Interactive card in chat allowing partner to tap "Accept & Play" to launch the specific game.
  - `gift`: Virtual gift card with unboxing animation.
  - `letter`: Romantic letter preview card.
- **Micro-Interactions**:
  - Quick emoji reactions (💖, 😘, 😍, 🔥, ✨, 🥺).
  - Reply to specific message.
  - Delete/unsend message.
  - Haptic feedback on send/receive/reaction.

## 2. Calling (Audio & Video)
- Direct couple calling with LiveKit / WebRTC room signaling.
- Call states: `initiating`, `ringing`, `connected`, `ended`, `missed`, `rejected`.
- Native incoming call banner/modal overlay when app is open.
- In-call controls: Mute microphone, flip camera, toggle video, end call, call timer.

## 3. Shared Space & Productivity
- Shared Reminders & To-Dos: Checklists for errands, dates, shopping.
- Shared Notes: Private couple markdown/rich text notes.
- Shared Calendar: Milestones, anniversaries, date nights, countdowns.

## 4. Games & Relationship Bonding
- All 43 created games accessible from both the Game Center hub and directly from Chat via game invitations.
- Score and achievement syncing recorded to couple history.

## 5. Security & Isolation
- Supabase Row Level Security (RLS) on all tables ensuring queries filter exclusively by `couple_id` belonging to the authenticated user.
- End-to-end credential security via `expo-secure-store`.
