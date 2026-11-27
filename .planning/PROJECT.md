# Two Hearts, One World

A private, premium, messaging-first digital world exclusively engineered for couples.

## Vision & Core Concept
Two Hearts, One World is an AI-powered romantic couple platform built around real-time private communication. Chat is the central lifeblood of the experience, naturally integrating multiplayer games, voice/video calling, romantic letters, interactive love pops, shared memories, calendars, and reminders.

## Non-Negotiable Requirements
1. **Fully functional private 1-to-1 messaging**: Instant text, typing indicators, read receipts, message replies, message reactions.
2. **Real-time communication**: Powered by Supabase Realtime (Postgres Changes & Broadcast).
3. **Rich media sharing**: Images, videos, and voice audio messages recorded and played back seamlessly.
4. **Audio & video calling**: Powered by LiveKit / WebRTC with incoming call alerts and call state management.
5. **In-Chat Game Launching**: Launch any of the 43 existing games directly from chat with interactive invitation cards and live results.
6. **Interactive quizzes & challenges**: Compatibility tests, daily couple challenges, quizzes embedded directly in chat and shared space.
7. **Animated Love Pops**: Floating kiss bursts, heart showers, sparkle touches with haptics and animations.
8. **Romantic letters & virtual gifts**: Interactive letter opening and gift unboxing animations.
9. **Shared reminders, notes & calendar**: Shared date night planning, couple to-dos, anniversary countdowns.
10. **Shared memories & photo albums**: High-resolution private media vault with timeline and albums.
11. **Optional AI features**: Romantic prompts, love letters assistance, compatibility analysis.
12. **Private authentication & data isolation**: Strict Row Level Security (RLS) guaranteeing zero cross-couple data leakage.
13. **Cross-platform**: Android, iOS, and Web compatibility via Expo SDK 58.
14. **Multi-couple extensible architecture**: Designed from ground up to support independent couple spaces.

## Tech Stack
- **Framework**: Expo SDK 58 (React Native 0.88, React 19, TypeScript)
- **Navigation**: Expo Router (File-based routing)
- **Backend**: Supabase (PostgreSQL, Auth, Realtime, Storage, Edge Functions)
- **Calling**: LiveKit / WebRTC
- **Client State**: TanStack Query + React Context
- **Animation**: React Native Reanimated + Expo Haptics
- **Design System**: Dreamy glassmorphism (#FF75A9, #E94D91, #B69CFF, #7956C8)
