# SYSTEM ARCHITECTURE: TWO HEARTS, ONE WORLD

## 1. System Overview

```
 ┌──────────────────────────────────────────────────────────────┐
 │                      Client Applications                     │
 │          (iOS / Android via Expo + Web via Expo Web)         │
 └──────────────┬───────────────────────────────┬───────────────┘
                │ HTTPS / REST                  │ WebSockets (WSS)
                ▼                               ▼
 ┌──────────────────────────────────────────────────────────────┐
 │                      Supabase Platform                       │
 │                                                              │
 │   ┌────────────────────┐          ┌──────────────────────┐   │
 │   │   Supabase Auth    │          │  Supabase Realtime   │   │
 │   │ (JWT / Session)    │          │ (Presence/Broadcast) │   │
 │   └─────────┬──────────┘          └──────────┬───────────┘   │
 │             │                                │               │
 │             ▼                                ▼               │
 │   ┌──────────────────────────────────────────────────────┐   │
 │   │              PostgreSQL Database + RLS               │   │
 │   │      (Profiles, Couples, Games, Memories, Gifts)     │   │
 │   └─────────┬────────────────────────────────┬───────────┘   │
 │             │                                │               │
 │             ▼                                ▼               │
 │   ┌────────────────────┐          ┌──────────────────────┐   │
 │   │  Supabase Storage  │          │    Edge Functions    │   │
 │   │ (Private Buckets)  │          │   (AI & Game Logic)  │   │
 │   └────────────────────┘          └──────────┬───────────┘   │
 └──────────────────────────────────────────────┼───────────────┘
                                                │ HTTPS
                                                ▼
                                     ┌─────────────────────┐
                                     │     AI Provider     │
                                     │ (Gemini/OpenAI/etc) │
                                     └─────────────────────┘
```

## 2. Layered Client Architecture

- **Presentation Layer**:
  - Expo Router v4 file-based routing.
  - Custom Glassmorphism UI components (`GlassCard`, `GradientButton`, `FloatingHearts`).
  - React Native Reanimated for smooth spring and timing transitions.
- **State & Data Layer**:
  - TanStack Query (React Query) for server state caching, optimistic updates, and background refetching.
  - React Contexts: `AuthProvider`, `CoupleProvider`, `ThemeContext`.
- **Realtime Layer**:
  - Supabase Realtime Channels for game-room state broadcasting, presence indicators, and instant notification pushes.
- **Storage Layer**:
  - `expo-secure-store` for native encrypted JWT persistence.
  - Web fallback to secure local storage.

## 3. Realtime Multiplayer Protocol ("Together We Win")
- **Room Lifecycle**:
  1. Player 1 hosts -> Row created in `multiplayer_rooms` with state `waiting`.
  2. Player 2 joins via invitation or push -> State switches to `playing`.
  3. Clients subscribe to channel `room:{room_id}` with broadcast events:
     - `player_input`: `{ playerId, action, x, y, timestamp }`
     - `game_sync`: `{ state, score, heartsRemaining, timestamp }`
     - `game_complete`: `{ finalScore, duration, victory: true }`
  4. Heartbeats sent every 2000ms. Disconnection pauses match with 30s grace period for reconnect.
