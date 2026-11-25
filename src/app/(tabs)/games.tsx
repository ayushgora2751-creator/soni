import React, { useState, useMemo } from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { GradientContainer } from '../../components/common/GradientContainer';
import { GlassCard } from '../../components/common/GlassCard';
import { Badge } from '../../components/common/Badge';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing, borderRadius } from '../../theme/spacing';

export type GameCategory = 'all' | 'special' | 'text' | 'interactive' | 'romantic' | 'quick';

export interface GameItem {
  id: string;
  title: string;
  badge: string;
  badgeVariant: 'primary' | 'lavender' | 'success';
  icon: string;
  description: string;
  route: string;
  category: 'special' | 'text' | 'interactive';
  tags: string[];
  isFeatured?: boolean;
}

const ALL_GAMES: GameItem[] = [
  // --- SPECIAL SIGNATURE GAMES (6) ---
  {
    id: 'together-we-win',
    title: 'Together We Win',
    badge: 'SIGNATURE CO-OP',
    badgeVariant: 'primary',
    icon: '✨',
    description: 'Opposite-side dual controls! Solve cooperative puzzles and collect hearts in real-time.',
    route: '/games/together-we-win',
    category: 'special',
    tags: ['romantic', 'co-op', 'featured'],
    isFeatured: true,
  },
  {
    id: 'heart-catcher',
    title: 'Heart Catcher',
    badge: 'COOPERATIVE CATCHER',
    badgeVariant: 'primary',
    icon: '🧺',
    description: 'Cooperate with dual baskets to catch falling glowing hearts, golden stars, and build combo multipliers!',
    route: '/games/heart-catcher',
    category: 'special',
    tags: ['romantic', 'quick', 'co-op', 'featured'],
    isFeatured: true,
  },
  {
    id: 'two-sided-maze',
    title: 'Two-Sided Maze',
    badge: 'COOPERATIVE LABYRINTH',
    badgeVariant: 'primary',
    icon: '🌀',
    description: 'Each partner controls one side of an intricate maze, unlocking gates for each other to meet in the middle!',
    route: '/games/two-sided-maze',
    category: 'special',
    tags: ['romantic', 'co-op'],
  },
  {
    id: 'love-bridge',
    title: 'Love Bridge',
    badge: 'COOPERATIVE TIMING',
    badgeVariant: 'primary',
    icon: '🌉',
    description: 'Synchronize taps to place 6 sacred keystones (Trust, Communication, Passion) across the starlit canyon.',
    route: '/games/love-bridge',
    category: 'special',
    tags: ['romantic', 'co-op'],
  },
  {
    id: 'couple-race',
    title: 'Couple Race',
    badge: 'RACE TO LOVE CASTLE',
    badgeVariant: 'primary',
    icon: '🏎️',
    description: 'Playful derby race to the Love Castle! Tap fast and answer sudden turbo trivia for speed boosts!',
    route: '/games/couple-race',
    category: 'special',
    tags: ['quick', 'competitive'],
  },
  {
    id: 'balloon-pop',
    title: 'Balloon Pop',
    badge: 'CO-OP LOVE POP',
    badgeVariant: 'primary',
    icon: '🎈',
    description: 'Pop floating heart balloons together to discover hidden sweet affirmations and romantic date coupons.',
    route: '/games/balloon-pop',
    category: 'special',
    tags: ['romantic', 'quick', 'co-op'],
  },

  // --- TEXT & CONVERSATION GAMES (16) ---
  {
    id: 'truth-or-dare',
    title: 'Truth or Dare',
    badge: 'INTIMACY & PLAY',
    badgeVariant: 'lavender',
    icon: '🎲',
    description: 'Romantic, spicy, and deep questions and dares. Includes custom AI card generator!',
    route: '/games/truth-or-dare',
    category: 'text',
    tags: ['romantic'],
  },
  {
    id: 'would-you-rather',
    title: 'Would You Rather?',
    badge: 'SIMULTANEOUS REVEAL',
    badgeVariant: 'lavender',
    icon: '⚖️',
    description: 'Pick between two intriguing relationship dilemmas and reveal your answers together!',
    route: '/games/would-you-rather',
    category: 'text',
    tags: ['romantic', 'quick'],
  },
  {
    id: 'who-knows-whom-better',
    title: 'Who Knows Whom Better',
    badge: 'TEST YOUR BOND',
    badgeVariant: 'lavender',
    icon: '🧐',
    description: 'Score points by correctly predicting your partner’s favorites, habits, and secret desires.',
    route: '/games/who-knows-whom-better',
    category: 'text',
    tags: ['romantic'],
  },
  {
    id: 'twenty-questions',
    title: '20 Questions',
    badge: 'COUPLE TELEPATHY',
    badgeVariant: 'lavender',
    icon: '❓',
    description: 'Think of a romantic memory, dream trip, or gift. Can your partner guess within 20 questions?',
    route: '/games/twenty-questions',
    category: 'text',
    tags: ['romantic'],
  },
  {
    id: 'guess-the-word',
    title: 'Guess the Word',
    badge: 'HINTS & CLUES',
    badgeVariant: 'lavender',
    icon: '💡',
    description: 'Give clever one-word romantic hints without saying the forbidden taboo terms!',
    route: '/games/guess-the-word',
    category: 'text',
    tags: ['quick'],
  },
  {
    id: 'never-have-i-ever',
    title: 'Never Have I Ever',
    badge: 'CONFESSION & FUN',
    badgeVariant: 'lavender',
    icon: '🙈',
    description: 'Reveal funny, surprising, and unforgettable couple secrets and romantic confessions.',
    route: '/games/never-have-i-ever',
    category: 'text',
    tags: ['romantic', 'quick'],
  },
  {
    id: 'finish-my-sentence',
    title: 'Finish My Sentence',
    badge: 'HEARTFELT PROMPTS',
    badgeVariant: 'lavender',
    icon: '✍️',
    description: 'Complete intimate sentence starters like "The moment I knew I loved you was..."',
    route: '/games/finish-my-sentence',
    category: 'text',
    tags: ['romantic'],
  },
  {
    id: 'two-truths-and-a-lie',
    title: 'Two Truths & a Lie',
    badge: 'BLUFF DETECTOR',
    badgeVariant: 'lavender',
    icon: '🎭',
    description: 'Tell two true romantic memories and one clever lie. Can your soulmate spot the fake?',
    route: '/games/two-truths-and-a-lie',
    category: 'text',
    tags: ['quick'],
  },
  {
    id: 'compatibility-quiz',
    title: 'Compatibility Quiz',
    badge: 'DEEP DIVE',
    badgeVariant: 'success',
    icon: '🎯',
    description: 'Thought-provoking relationship scenarios that compute your emotional compatibility index.',
    route: '/games/compatibility-quiz',
    category: 'text',
    tags: ['romantic'],
  },
  {
    id: 'this-or-that',
    title: 'This or That',
    badge: 'RAPID ALIGNMENT',
    badgeVariant: 'lavender',
    icon: '⚡',
    description: 'Coffee in bed or sunrise hike? Midnight talks or morning cuddles? Instant alignment test!',
    route: '/games/this-or-that',
    category: 'text',
    tags: ['romantic', 'quick'],
  },
  {
    id: 'guess-my-answer',
    title: 'Guess My Answer',
    badge: 'PREDICTION',
    badgeVariant: 'lavender',
    icon: '🔮',
    description: 'One partner secretly locks in an answer; the other tries to read their mind!',
    route: '/games/guess-my-answer',
    category: 'text',
    tags: ['romantic'],
  },
  {
    id: 'word-association',
    title: 'Word Association',
    badge: 'SYNCHRONICITY',
    badgeVariant: 'lavender',
    icon: '💭',
    description: 'Speak the first word that comes to mind. Reach emotional sync streaks together!',
    route: '/games/word-association',
    category: 'text',
    tags: ['quick'],
  },
  {
    id: 'love-memory-quiz',
    title: 'Love Memory Quiz',
    badge: 'RELATIONSHIP VAULT',
    badgeVariant: 'lavender',
    icon: '🕰️',
    description: 'Where was our first anniversary? Who said I love you first? Test your shared history!',
    route: '/games/love-memory-quiz',
    category: 'text',
    tags: ['romantic'],
  },
  {
    id: 'rapid-fire',
    title: 'Rapid Fire',
    badge: '12S COUNTDOWN',
    badgeVariant: 'primary',
    icon: '🔥',
    description: 'Live ticking timer countdowns! Answer honestly without hesitation or overthinking.',
    route: '/games/rapid-fire',
    category: 'text',
    tags: ['quick'],
  },
  {
    id: 'build-a-story',
    title: 'Build a Story',
    badge: 'CREATIVE CO-AUTHOR',
    badgeVariant: 'lavender',
    icon: '📖',
    description: 'Take turns writing sentences to craft your own hilarious or fairytale couple adventure.',
    route: '/games/build-a-story',
    category: 'text',
    tags: ['romantic'],
  },
  {
    id: 'guess-the-song',
    title: 'Guess the Song',
    badge: 'LOVE PLAYLIST',
    badgeVariant: 'lavender',
    icon: '🎵',
    description: 'Read romantic lyric snippets and melodies to guess your special couple anthems!',
    route: '/games/guess-the-song',
    category: 'text',
    tags: ['romantic', 'quick'],
  },
  {
    id: 'daily-challenge',
    title: 'Daily Couple Challenge',
    badge: 'DAILY STREAK',
    badgeVariant: 'success',
    icon: '🌟',
    description: 'A fresh intimacy-building mission every morning to strengthen your unbroken love bond.',
    route: '/games/daily-challenge',
    category: 'text',
    tags: ['romantic'],
  },

  // --- INTERACTIVE & CLASSIC GAMES (20) ---
  {
    id: 'tic-tac-toe',
    title: 'Tic Tac Toe (Hearts & Kisses)',
    badge: 'HEARTS VS KISSES',
    badgeVariant: 'primary',
    icon: '⭕',
    description: 'Classic 3x3 duel played with glowing 💖 Hearts and 💋 Kisses.',
    route: '/games/tic-tac-toe',
    category: 'interactive',
    tags: ['quick', 'competitive'],
  },
  {
    id: 'connect-four',
    title: 'Connect 4',
    badge: 'FOUR IN A ROW',
    badgeVariant: 'lavender',
    icon: '🔴',
    description: 'Drop pink and purple tokens down the vertical grid to connect four in a row!',
    route: '/games/connect-four',
    category: 'interactive',
    tags: ['competitive'],
  },
  {
    id: 'rock-paper-scissors',
    title: 'Rock Paper Scissors',
    badge: 'BEST OF 5',
    badgeVariant: 'lavender',
    icon: '✌️',
    description: 'Quick decisions! Rock, Paper, Scissors with romantic forfeits for the loser.',
    route: '/games/rock-paper-scissors',
    category: 'interactive',
    tags: ['quick', 'competitive'],
  },
  {
    id: 'hangman',
    title: 'Couple Hangman',
    badge: 'SECRET PHRASES',
    badgeVariant: 'lavender',
    icon: '🔤',
    description: 'Guess letters to uncover sweet romantic phrases before your petals run out!',
    route: '/games/hangman',
    category: 'interactive',
    tags: ['quick'],
  },
  {
    id: 'snakes-and-ladders',
    title: 'Snakes & Ladders (Love Edition)',
    badge: 'BOARD GAME',
    badgeVariant: 'primary',
    icon: '🪜',
    description: 'Roll dice to climb ladders of sweet moments and dodge playful lovers’ spats.',
    route: '/games/snakes-and-ladders',
    category: 'interactive',
    tags: ['romantic'],
  },
  {
    id: 'chess',
    title: 'Romantic Chess',
    badge: 'STRATEGY DUEL',
    badgeVariant: 'lavender',
    icon: '♟️',
    description: 'Full chess board rendered in rose & lavender hues. Capture your partner’s heart king!',
    route: '/games/chess',
    category: 'interactive',
    tags: ['competitive'],
  },
  {
    id: 'checkers',
    title: 'Checkers',
    badge: 'CLASSIC DRAFTS',
    badgeVariant: 'lavender',
    icon: '🏁',
    description: 'Diagonal jumping and king crown promotions on a romantic checkered board.',
    route: '/games/checkers',
    category: 'interactive',
    tags: ['competitive'],
  },
  {
    id: 'memory-match',
    title: 'Memory Match',
    badge: 'CARD FLIP',
    badgeVariant: 'success',
    icon: '🃏',
    description: 'Flip cards to find pairs of romantic love symbols. Test your visual memory together!',
    route: '/games/memory-match',
    category: 'interactive',
    tags: ['quick', 'romantic'],
  },
  {
    id: 'game-2048',
    title: '2048 Love Edition',
    badge: 'SLIDE & MERGE',
    badgeVariant: 'lavender',
    icon: '🔢',
    description: 'Slide numbers together to merge them up to the ultimate 2048 Love Heart tile!',
    route: '/games/game-2048',
    category: 'interactive',
    tags: ['quick'],
  },
  {
    id: 'minesweeper',
    title: 'Love Sweeper',
    badge: 'HEART DEFUSER',
    badgeVariant: 'lavender',
    icon: '💣',
    description: 'Uncover romantic safe tiles without detonating hidden heartbreak mines!',
    route: '/games/minesweeper',
    category: 'interactive',
    tags: ['quick'],
  },
  {
    id: 'word-search',
    title: 'Word Search',
    badge: 'ROMANTIC GRID',
    badgeVariant: 'lavender',
    icon: '🔍',
    description: 'Find hidden words of love, passion, and affection inside a letter grid.',
    route: '/games/word-search',
    category: 'interactive',
    tags: ['romantic'],
  },
  {
    id: 'battleship',
    title: 'Battleship Love Fleet',
    badge: 'GRID GUESSING',
    badgeVariant: 'lavender',
    icon: '🚢',
    description: 'Call out coordinates to locate and sink your partner’s secret love fleet!',
    route: '/games/battleship',
    category: 'interactive',
    tags: ['competitive'],
  },
  {
    id: 'dots-and-boxes',
    title: 'Dots and Boxes',
    badge: 'TERRITORY CLAIM',
    badgeVariant: 'lavender',
    icon: '📦',
    description: 'Connect dots to complete boxes and claim territories with your personal monogram!',
    route: '/games/dots-and-boxes',
    category: 'interactive',
    tags: ['competitive'],
  },
  {
    id: 'four-pics-one-word',
    title: '4 Pics 1 Word',
    badge: 'VISUAL TRIVIA',
    badgeVariant: 'lavender',
    icon: '🖼️',
    description: 'Examine four romantic photo clues to decipher the single shared love concept.',
    route: '/games/four-pics-one-word',
    category: 'interactive',
    tags: ['quick'],
  },
  {
    id: 'ludo',
    title: 'Couple Ludo',
    badge: '4 TOKENS RACE',
    badgeVariant: 'primary',
    icon: '🎲',
    description: 'Roll the lucky die to guide all 4 tokens around the board and into your home haven.',
    route: '/games/ludo',
    category: 'interactive',
    tags: ['competitive'],
  },
  {
    id: 'jigsaw-puzzle',
    title: 'Jigsaw Puzzle',
    badge: 'SLIDING TILES',
    badgeVariant: 'lavender',
    icon: '🧩',
    description: 'Slide jigsaw pieces into place to assemble the beautiful romantic couple artwork.',
    route: '/games/jigsaw-puzzle',
    category: 'interactive',
    tags: ['quick', 'romantic'],
  },
  {
    id: 'whack-a-mole',
    title: 'Whack-a-Heart',
    badge: 'REFLEX TEST',
    badgeVariant: 'primary',
    icon: '🔨',
    description: 'Tap popped up hearts rapidly before they disappear into their burrows!',
    route: '/games/whack-a-mole',
    category: 'interactive',
    tags: ['quick', 'competitive'],
  },
  {
    id: 'reaction-challenge',
    title: 'Reaction Challenge',
    badge: 'LIGHTNING REFLEX',
    badgeVariant: 'primary',
    icon: '⚡',
    description: 'Wait for the screen to flash pink and tap instantly! Who has the faster pulse?',
    route: '/games/reaction-challenge',
    category: 'interactive',
    tags: ['quick', 'competitive'],
  },
  {
    id: 'color-match',
    title: 'Color Match',
    badge: 'STROOP TEST',
    badgeVariant: 'lavender',
    icon: '🎨',
    description: 'Does the word match the ink color? Rapid mind-bending couple reflex test!',
    route: '/games/color-match',
    category: 'interactive',
    tags: ['quick'],
  },
  {
    id: 'maze-challenge',
    title: 'Maze Challenge',
    badge: 'SOLO / CO-OP ESCAPE',
    badgeVariant: 'lavender',
    icon: '🗺️',
    description: 'Navigate through winding pathways to reach your soulmate at the maze finish.',
    route: '/games/maze-challenge',
    category: 'interactive',
    tags: ['quick'],
  },
];

export default function GamesScreen() {
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState<GameCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Filter games based on category and search query
  const filteredGames = useMemo(() => {
    return ALL_GAMES.filter((g) => {
      // Category filter
      let matchesCategory = true;
      if (selectedCategory === 'special') matchesCategory = g.category === 'special';
      else if (selectedCategory === 'text') matchesCategory = g.category === 'text';
      else if (selectedCategory === 'interactive') matchesCategory = g.category === 'interactive';
      else if (selectedCategory === 'romantic') matchesCategory = g.tags.includes('romantic');
      else if (selectedCategory === 'quick') matchesCategory = g.tags.includes('quick');

      // Search filter
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        g.title.toLowerCase().includes(q) ||
        g.description.toLowerCase().includes(q) ||
        g.tags.some((t) => t.toLowerCase().includes(q));

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const selectFilter = (cat: GameCategory) => {
    try { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); } catch {}
    setSelectedCategory(cat);
  };

  // Quick Random Surprise Play
  const playRandomGame = () => {
    try { Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success); } catch {}
    const randomIndex = Math.floor(Math.random() * ALL_GAMES.length);
    const chosen = ALL_GAMES[randomIndex];
    router.push(chosen.route as any);
  };

  return (
    <GradientContainer variant="light">
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        {/* Header with Title and Romantic Tagline */}
        <View style={styles.header}>
          <Text style={[typography.h2, styles.title]}>Our Games ♡</Text>
          <Text style={styles.tagline}>
            PLAY TOGETHER · LAUGH TOGETHER · GROW TOGETHER
          </Text>
        </View>

        {/* Search Bar + Surprise Play */}
        <View style={styles.searchRow}>
          <View style={styles.searchContainer}>
            <Text style={styles.searchIcon}>🔍</Text>
            <TextInput
              style={styles.searchInput}
              placeholder="Search 43 couple games..."
              placeholderTextColor={colors.light.textTertiary}
              value={searchQuery}
              onChangeText={setSearchQuery}
              clearButtonMode="while-editing"
            />
          </View>
          <TouchableOpacity
            style={styles.surpriseButton}
            onPress={playRandomGame}
            activeOpacity={0.8}
          >
            <Text style={styles.surpriseIcon}>🎲</Text>
            <Text style={styles.surpriseText}>Surprise!</Text>
          </TouchableOpacity>
        </View>

        {/* Filter Tabs Scrollable */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterBar}
        >
          <TouchableOpacity
            onPress={() => selectFilter('all')}
            style={[
              styles.filterChip,
              selectedCategory === 'all' && styles.filterChipActive,
            ]}
          >
            <Text
              style={[
                styles.filterText,
                selectedCategory === 'all' && styles.filterTextActive,
              ]}
            >
              All ({ALL_GAMES.length})
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => selectFilter('special')}
            style={[
              styles.filterChip,
              selectedCategory === 'special' && styles.filterChipActive,
            ]}
          >
            <Text
              style={[
                styles.filterText,
                selectedCategory === 'special' && styles.filterTextActive,
              ]}
            >
              ✨ Special Co-op (6)
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => selectFilter('text')}
            style={[
              styles.filterChip,
              selectedCategory === 'text' && styles.filterChipActive,
            ]}
          >
            <Text
              style={[
                styles.filterText,
                selectedCategory === 'text' && styles.filterTextActive,
              ]}
            >
              💬 Text Games (16)
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => selectFilter('interactive')}
            style={[
              styles.filterChip,
              selectedCategory === 'interactive' && styles.filterChipActive,
            ]}
          >
            <Text
              style={[
                styles.filterText,
                selectedCategory === 'interactive' && styles.filterTextActive,
              ]}
            >
              🎮 Classic Games (20)
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => selectFilter('romantic')}
            style={[
              styles.filterChip,
              selectedCategory === 'romantic' && styles.filterChipActive,
            ]}
          >
            <Text
              style={[
                styles.filterText,
                selectedCategory === 'romantic' && styles.filterTextActive,
              ]}
            >
              💖 Romantic
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => selectFilter('quick')}
            style={[
              styles.filterChip,
              selectedCategory === 'quick' && styles.filterChipActive,
            ]}
          >
            <Text
              style={[
                styles.filterText,
                selectedCategory === 'quick' && styles.filterTextActive,
              ]}
            >
              ⚡ Quick Play
            </Text>
          </TouchableOpacity>
        </ScrollView>

        {/* Featured Hero Banner (if viewing All or Special) */}
        {(selectedCategory === 'all' || selectedCategory === 'special') && !searchQuery && (
          <TouchableOpacity
            activeOpacity={0.88}
            onPress={() => router.push('/games/together-we-win' as any)}
            style={styles.featuredWrapper}
          >
            <GlassCard variant="glow" style={styles.featuredCard}>
              <View style={styles.featuredHeader}>
                <Badge label="SIGNATURE EXPERIENCE" variant="primary" />
                <Text style={styles.featuredTag}>NEW DUAL-TOUCH</Text>
              </View>
              <View style={styles.featuredContent}>
                <View style={styles.featuredLeft}>
                  <Text style={[typography.h3, styles.featuredTitle]}>Together We Win</Text>
                  <Text style={styles.featuredSubtitle}>
                    Opposite-side dual controls! Solve cooperative puzzles and collect hearts in real-time.
                  </Text>
                  <View style={styles.playBadge}>
                    <Text style={styles.playBadgeText}>Tap to Play Co-op →</Text>
                  </View>
                </View>
                <View style={styles.featuredIconBox}>
                  <Text style={styles.featuredEmoji}>✨💑✨</Text>
                </View>
              </View>
            </GlassCard>
          </TouchableOpacity>
        )}

        {/* Games List */}
        <View style={styles.listSection}>
          <Text style={styles.countText}>
            Showing {filteredGames.length} of {ALL_GAMES.length} games
          </Text>

          {filteredGames.map((game) => (
            <TouchableOpacity
              key={game.id}
              activeOpacity={0.8}
              onPress={() => router.push(game.route as any)}
              style={styles.cardWrapper}
            >
              <GlassCard
                variant={game.category === 'special' ? 'glow' : 'default'}
                style={[
                  styles.gameCard,
                  game.category === 'special' && {
                    borderColor: colors.light.primary,
                    borderWidth: 1.5,
                  },
                ]}
              >
                <View style={styles.gameRow}>
                  <View style={styles.iconCircle}>
                    <Text style={styles.gameIcon}>{game.icon}</Text>
                  </View>
                  <View style={styles.gameInfo}>
                    <View style={styles.badgeRow}>
                      <Badge label={game.badge} variant={game.badgeVariant} />
                    </View>
                    <Text style={[typography.h4, styles.gameTitle]}>{game.title}</Text>
                    <Text style={[typography.bodySmall, styles.gameDesc]}>
                      {game.description}
                    </Text>
                  </View>
                </View>
              </GlassCard>
            </TouchableOpacity>
          ))}
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>
    </GradientContainer>
  );
}

const styles = StyleSheet.create({
  scroll: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.md,
  },
  header: {
    marginBottom: spacing.sm,
  },
  title: {
    color: colors.light.text,
  },
  tagline: {
    color: colors.light.primary,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.2,
    marginTop: 4,
  },
  searchRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  searchContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.7)',
    borderRadius: borderRadius.lg,
    paddingHorizontal: spacing.sm,
    height: 44,
    borderWidth: 1,
    borderColor: 'rgba(255, 117, 169, 0.25)',
  },
  searchIcon: {
    fontSize: 16,
    marginRight: 6,
  },
  searchInput: {
    flex: 1,
    fontSize: 13,
    color: colors.light.text,
  },
  surpriseButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.light.surfaceSecondary,
    paddingHorizontal: spacing.sm,
    borderRadius: borderRadius.lg,
    height: 44,
    borderWidth: 1,
    borderColor: colors.light.primary,
  },
  surpriseIcon: {
    fontSize: 16,
    marginRight: 4,
  },
  surpriseText: {
    color: colors.light.primary,
    fontWeight: '700',
    fontSize: 12,
  },
  filterBar: {
    flexDirection: 'row',
    gap: spacing.xs,
    paddingVertical: spacing.xs,
    marginBottom: spacing.sm,
  },
  filterChip: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 7,
    borderRadius: borderRadius.round,
    backgroundColor: 'rgba(255,255,255,0.65)',
    borderWidth: 1,
    borderColor: 'rgba(255, 117, 169, 0.2)',
  },
  filterChipActive: {
    backgroundColor: colors.light.primary,
    borderColor: colors.light.primary,
  },
  filterText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.light.textSecondary,
  },
  filterTextActive: {
    color: '#FFF',
    fontWeight: '700',
  },
  featuredWrapper: {
    marginBottom: spacing.md,
  },
  featuredCard: {
    padding: spacing.md,
    backgroundColor: 'rgba(255, 255, 255, 0.85)',
  },
  featuredHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  featuredTag: {
    fontSize: 9,
    fontWeight: '800',
    color: colors.light.primary,
    letterSpacing: 0.8,
  },
  featuredContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  featuredLeft: {
    flex: 1,
    paddingRight: spacing.sm,
  },
  featuredTitle: {
    color: colors.light.text,
    fontSize: 18,
    marginBottom: 4,
  },
  featuredSubtitle: {
    color: colors.light.textSecondary,
    fontSize: 12,
    lineHeight: 16,
    marginBottom: spacing.xs,
  },
  playBadge: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255, 117, 169, 0.15)',
    paddingHorizontal: spacing.xs,
    paddingVertical: 4,
    borderRadius: borderRadius.sm,
  },
  playBadgeText: {
    color: colors.light.primary,
    fontWeight: '700',
    fontSize: 11,
  },
  featuredIconBox: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xs,
  },
  featuredEmoji: {
    fontSize: 34,
  },
  listSection: {
    marginTop: spacing.xs,
  },
  countText: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.light.textTertiary,
    marginBottom: spacing.xs,
    letterSpacing: 0.5,
  },
  cardWrapper: {
    marginBottom: spacing.sm,
  },
  gameCard: {
    padding: spacing.sm,
  },
  gameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  iconCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: colors.light.surfaceSecondary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  gameIcon: {
    fontSize: 24,
  },
  gameInfo: {
    flex: 1,
  },
  badgeRow: {
    marginBottom: 2,
  },
  gameTitle: {
    color: colors.light.text,
    fontSize: 15,
  },
  gameDesc: {
    color: colors.light.textSecondary,
    marginTop: 2,
    fontSize: 12,
  },
});
