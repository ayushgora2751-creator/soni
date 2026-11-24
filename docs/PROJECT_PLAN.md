# PROJECT PLAN: TWO HEARTS, ONE WORLD

## 1. Executive Summary
"Two Hearts, One World" is a premium, AI-powered couple application combining private intimate social networking, synchronized multiplayer mini-games, and an AI-driven relationship companion. It provides an exclusive sanctuary for couples to play, share memories, answer thought-provoking questions, create personalized love letters, and deepen emotional intimacy.

## 2. Target Platforms
- iOS (via Expo / EAS Build)
- Android (via Expo / EAS Build)
- Web (via Expo Web / Metro Web)

## 3. Core Pillars
1. **Private Couple Space ("Our Space")**: Secure two-person sanctuary with live relationship counters, countdowns, emotional check-ins, and touch-sync heart animations.
2. **Multiplayer Game Center**: Synchronous turn-based and real-time games:
   - Truth or Dare
   - Would You Rather?
   - Couple Compatibility Quiz
   - Guess My Answer
   - Love Memory Quiz
   - Rapid Fire
   - Daily Couple Challenge
3. **Cooperative Multiplayer Engine ("Together We Win")**:
   - 2-player synchronized physics and cooperative puzzle modes.
   - Left side (Player 1) vs Right side (Player 2) cooperative controls.
   - Real-time Supabase channels with optimistic client interpolation and server validation.
4. **Love Corner**:
   - AI and custom Love Letter generator with interactive wax-seal envelope opening animations.
   - Virtual romantic gifts with celebration particle effects.
   - Shared romantic bucket list / wishlist.
5. **Private Memory Vault ("Our Little World")**:
   - End-to-end access-controlled photo and memory album.
   - "On This Day" anniversary flash-backs.
6. **AI Relationship Companion**:
   - Configurable LLM proxy backend (OpenAI, Gemini, Claude, Ollama).
   - Generates customized quiz questions, date ideas, compliments, and empathetic daily challenges without exposing API keys on client.

## 4. Engineering Team Roles & Responsibilities
- **Product Architect**: Feature parity, state orchestration, couple isolation invariant.
- **UI/UX Designer**: Dreamy pink & purple glassmorphic aesthetic, floating particle effects, responsive layouts.
- **React Native Developer**: 60fps animations with Reanimated, gesture handlers, native bridge compatibility.
- **Backend & Database Engineer**: PostgreSQL schema, Row-Level Security (RLS) enforcement, Supabase Storage and Edge Functions.
- **Multiplayer Game Developer**: Supabase Realtime presence, state synchronization, low-latency client-side prediction.
- **AI Engineer**: Prompt templates, multi-provider abstraction, tone-of-voice alignment.
- **Security & QA Engineer**: Zero data leakage between couples, end-to-end test cases.
