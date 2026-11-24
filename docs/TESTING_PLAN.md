# TESTING & QUALITY ASSURANCE PLAN

## 1. Testing Strategy

| Scope | Method | Tooling | Target Criteria |
|---|---|---|---|
| Type Safety | Static Typecheck | `tsc --noEmit` | Zero type errors across all files |
| Bundle & Lint | Build compilation | `expo lint` / Metro | Clean bundle compilation for Web & Native |
| Database Security | RLS Verification | SQL Test Suite | Block unauthorized queries between couple boundaries |
| Multiplayer Sync | Two-Account Simulation | Supabase Realtime | Under 100ms sync latency, accurate reconnection |
| Responsive Layout | Cross-viewport test | Web/Mobile preview | Mobile (<375px), Tablet (768px), Desktop (>1024px) |

## 2. Key Test Scenarios
1. **Authentication Flow**: User registers -> profile setup -> invites partner -> partner accepts code -> both dashboards sync.
2. **Couple Isolation Guarantee**: User X from Couple A cannot read or write to memories, letters, or game rooms of Couple B.
3. **Together We Win Synchronization**: Left player moves left side, right player moves right side; collectible states update instantaneously on both devices.
4. **Offline Resilience & Fallbacks**: If AI API is rate-limited or offline, curated romantic cards provide immediate delightful responses without crashing.
