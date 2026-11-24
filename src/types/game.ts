// Game TypeScript Types
import type { UUID } from './common';

export type GameType =
  | 'truth-or-dare'
  | 'would-you-rather'
  | 'compatibility-quiz'
  | 'guess-my-answer'
  | 'love-memory-quiz'
  | 'rapid-fire'
  | 'daily-challenge'
  | 'together-we-win';

export type GameStatus = 'waiting' | 'in_progress' | 'completed' | 'abandoned';

export interface GameSession {
  id: UUID;
  couple_id: UUID;
  game_type: GameType;
  status: GameStatus;
  state: Record<string, unknown>;
  current_round: number;
  total_rounds: number;
  scores: Record<UUID, number>;
  created_at: string;
  updated_at: string;
}

export interface GameQuestion {
  id: string;
  text: string;
  category?: string;
  options?: string[];
  is_ai_generated?: boolean;
}

// Truth or Dare
export type TruthOrDareChoice = 'truth' | 'dare';

// Would You Rather
export interface WouldYouRatherQuestion {
  id: string;
  option_a: string;
  option_b: string;
  category?: string;
}

// Together We Win
export type TogetherWeWinMode =
  | 'heart-connection'
  | 'two-sides'
  | 'love-puzzle'
  | 'collect-hearts';

export interface PlayerCoordinates {
  x: number; // 0 - 100 percentage
  y: number; // 0 - 100 percentage
}

export interface HeartItem {
  id: string;
  x: number;
  y: number;
  side: 'left' | 'right' | 'center';
  collected: boolean;
}

export interface TogetherWeWinState {
  mode: TogetherWeWinMode;
  p1Pos: PlayerCoordinates;
  p2Pos: PlayerCoordinates;
  hearts: HeartItem[];
  score: number;
  targetScore: number;
  completed: boolean;
  timeElapsed: number;
}

export interface MultiplayerRoom {
  id: UUID;
  couple_id: UUID;
  game_mode: TogetherWeWinMode;
  status: 'waiting' | 'playing' | 'paused' | 'completed';
  player_1_id: UUID;
  player_2_id?: UUID;
  game_state: TogetherWeWinState;
  created_at: string;
  updated_at: string;
}
