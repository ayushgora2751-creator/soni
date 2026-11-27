# Phased Development Roadmap — Two Hearts, One World

### Milestone 1: Messaging-First Core Experience

#### Phase 1: Realtime Messaging & Chat Core Foundation (CURRENT)
- Database schema: `messages` and `message_reactions` tables with full RLS.
- Chat tab added to primary navigation and accessible from anywhere.
- Supabase Realtime messaging service with optimistic UI, typing indicator, online presence, and delivery status (sent, delivered, read).
- Dreamy glassmorphism chat screen with message bubble styling, date headers, text input bar with love attachments launcher, and haptic feedback.
- Verification: Multi-user message simulation, TypeScript check, unit test validation.

#### Phase 2: Rich Media Sharing in Chat
- Supabase Storage bucket `couple-media` with RLS.
- Image picker and camera integration.
- Voice message recording (Expo AV) and custom waveform player.
- Video message preview and playback.
- Media upload progress indicators and full-screen media modal.

#### Phase 3: Interactive Love Pops & Romantic Micro-Interactions in Chat
- Love Pop message types: Kiss Burst, Heart Shower, Love Bomb, Sparkle Touch.
- Full-screen reanimated particle explosions and synchronized haptics upon receipt or tap.
- Message reactions (💖, 😘, 😍, 🔥, ✨, 🥺) with floating reaction animations.

#### Phase 4: In-Chat Games & Challenges Launcher
- In-chat game invitation cards for any of the 43 existing games.
- "Accept & Play" direct deep link to the game route.
- Game completion banner posted back into chat with scores and romantic celebration.

#### Phase 5: Audio & Video Calling
- WebRTC / LiveKit signaling schema (`call_sessions` table).
- Call banner and incoming call ringing modal.
- Active call screen with audio/video stream renderers, mute, camera toggle, and duration counter.

#### Phase 6: Shared Reminders, Notes & Couple Calendar
- Shared checklists, notes, and calendar event tables.
- UI tab / section integrated into Shared Space and accessible via chat attachments.

#### Phase 7: Multi-Account End-to-End Testing, Polish & Production Readiness
- Dual account simulation test suite.
- Performance optimization, offline cache with TanStack Query.
- Final build verification on iOS, Android, and Web.
