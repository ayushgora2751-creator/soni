# API & EDGE FUNCTIONS SPECIFICATION

## 1. Supabase Client Integration

All client operations use `@supabase/supabase-js` initialized with custom persistent storage (`expo-secure-store` on iOS/Android, `localStorage` on Web).

### Authentication Endpoints
- `supabase.auth.signUp({ email, password, options: { data: { display_name } } })`
- `supabase.auth.signInWithPassword({ email, password })`
- `supabase.auth.signOut()`
- `supabase.auth.resetPasswordForEmail(email)`

## 2. Supabase Edge Functions

### `POST /functions/v1/ai-generate`
Secure server-side LLM gateway preventing client API key exposure.
- **Headers**: `Authorization: Bearer <user_jwt>`
- **Request Body**:
  ```json
  {
    "feature": "love-letter" | "truth-or-dare" | "compatibility-quiz" | "daily-challenge" | "compliment" | "date-idea",
    "params": {
      "mood": "romantic",
      "couple_names": ["Partner A", "Partner B"],
      "custom_prompt": "Optional note"
    }
  }
  ```
- **Response**:
  ```json
  {
    "success": true,
    "result": "...",
    "tokens_used": 142
  }
  ```

### `POST /functions/v1/game-validate`
Validates game score progression and anti-cheat checks for "Together We Win" cooperative game sessions.
- **Headers**: `Authorization: Bearer <user_jwt>`
- **Request Body**:
  ```json
  {
    "room_id": "uuid",
    "game_mode": "collect-hearts",
    "events": [...]
  }
  ```
- **Response**:
  ```json
  {
    "valid": true,
    "completed": true,
    "final_score": 100
  }
  ```

### `POST /functions/v1/couple-invite`
Generates cryptographically random 8-character invitation code with 24-hour expiration.
- **Response**:
  ```json
  {
    "code": "HEART982",
    "expires_at": "2026-11-26T01:30:00Z"
  }
  ```
