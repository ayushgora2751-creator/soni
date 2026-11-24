# Two Hearts, One World (Couple App)

A romantic, AI-powered couple application featuring synchronous multiplayer games, cooperative challenges, a private memory vault, and an AI relationship companion.

Built with **React Native / Expo SDK 58**, **Expo Router v4**, **TypeScript**, and **Supabase**.

---

## 🌟 Key Features

### 1. "Our Space" (Main Couple Sanctuary)
- Live synchronized days-together counter & anniversary countdown.
- Interactive central heart lifeline with haptic feedback and real-time touch broadcast.
- Daily curated romantic notes and intimacy-building challenges.
- Quick launchers for games and romantic memories.

### 2. Cooperative Multiplayer: "Together We Win"
- **Opposite-side dual touch controls**: Player 1 controls the left hemisphere, Player 2 controls the right hemisphere.
- Real-time collectible heart synchronization and cooperative puzzle mechanics.
- Anti-cheat server-side validation via Supabase Edge Functions.
- Celebration confetti & victory modals upon 100% cooperation.

### 3. Game Center
1. **Together We Win**: 2-player real-time cooperative game with 4 modes.
2. **Truth or Dare**: Turn-based intimate dilemmas with romantic, deep, funny, and random categories.
3. **Would You Rather?**: Simultaneous choice submissions with animated reveal and match calculation.
4. **Couple Compatibility Quiz**: Simultaneous answering with soulmate percentage scoring.
5. **Guess My Answer**: Secret prediction game.
6. **Love Memory Quiz**: Milestone and trivia quiz based on your shared memories.
7. **Rapid Fire**: 10-second adrenaline instinct countdowns.
8. **Daily Couple Challenge**: Intimacy prompts with daily streak tracking.

### 4. Love Corner
- **Love Letter Generator**: AI-assisted and handcrafted love letters with 8 emotional moods and interactive wax-seal envelope animations.
- **Virtual Gifts**: Send virtual velvet roses, glowing hearts, teddy bears, and chocolates with celebration particle bursts.
- **Compliment Generator**: Instant heartwarming compliments.
- **Shared Wishlist**: Bucket list for romantic trips, date nights, and milestones.

### 5. Private Memory Vault ("Our Little World")
- Private photo gallery with secure access control.
- "On This Day" anniversary flash-backs.
- Favorite memories album.

---

## 🚀 Getting Started

### Prerequisites
- Node.js >= 18
- npm or bun

### 1. Installation
```bash
# Clone the repository
git clone <repo-url>
cd soni

# Install dependencies
npm install
```

### 2. Environment Setup
Copy the template environment file:
```bash
cp .env.example .env
```
Fill in your Supabase configuration:
```env
EXPO_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
EXPO_PUBLIC_APP_NAME="Two Hearts, One World"
```
*(Note: If no Supabase credentials are provided, the app automatically runs in interactive demo mode with sample couple data!)*

### 3. Running the App

```bash
# Start development server
npx expo start

# Run on Web (Browser)
npx expo start --web

# Run on Android
npx expo start --android

# Run on iOS
npx expo start --ios
```

---

## 🛡️ Database & Security

Database migrations with strict **Row Level Security (RLS)** are located in `supabase/migrations/`:
- `00001_create_schema.sql`: 16 core PostgreSQL tables with constraints and foreign keys.
- `00002_create_rls_policies.sql`: RLS policies guaranteeing zero data leakage between couples.
- `seed.sql`: Rich curated questions, truth/dare cards, and prompts.

---

## 📁 Project Architecture

```
src/
├── app/                  # Expo Router file-based screens
│   ├── (auth)/           # Welcome, Login, Signup, Couple Connect
│   ├── (tabs)/           # Our Space, Games, Memories, Love Corner, Profile
│   ├── games/            # Together We Win, Truth or Dare, Quizzes
│   └── love-corner/      # Love Letters, Virtual Gifts
├── components/           # Reusable Glassmorphism UI & Reanimated components
├── constants/            # Configurable app name & game parameters
├── features/             # Auth & Couple State Providers
├── services/             # Supabase & AI integration layer
├── theme/                # Dreamy pink & purple glassmorphic design system
├── types/                # Strict TypeScript interfaces
└── utils/                # Date, platform & validation helpers
```
