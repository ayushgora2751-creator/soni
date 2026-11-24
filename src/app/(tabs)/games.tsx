import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { useRouter } from 'expo-router';
import { GradientContainer } from '../../components/common/GradientContainer';
import { GlassCard } from '../../components/common/GlassCard';
import { Badge } from '../../components/common/Badge';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing } from '../../theme/spacing';

interface GameItem {
  id: string;
  title: string;
  badge: string;
  badgeVariant: 'primary' | 'lavender' | 'success';
  icon: string;
  description: string;
  route: string;
  isSpecial?: boolean;
}

const GAMES: GameItem[] = [
  {
    id: 'together-we-win',
    title: 'Together We Win',
    badge: 'COOPERATIVE MULTIPLAYER',
    badgeVariant: 'primary',
    icon: '✨',
    description: 'Opposite-side dual controls! Solve cooperative puzzles and collect hearts in real-time.',
    route: '/games/together-we-win',
    isSpecial: true,
  },
  {
    id: 'truth-or-dare',
    title: 'Truth or Dare',
    badge: 'TURN-BASED',
    badgeVariant: 'lavender',
    icon: '🎲',
    description: 'Romantic, deep, and playful questions with AI question generator and custom cards.',
    route: '/games/truth-or-dare',
  },
  {
    id: 'would-you-rather',
    title: 'Would You Rather?',
    badge: 'SIMULTANEOUS',
    badgeVariant: 'lavender',
    icon: '⚖️',
    description: 'Pick between two romantic dilemmas. Reveal together and see if your choices align!',
    route: '/games/would-you-rather',
  },
  {
    id: 'compatibility-quiz',
    title: 'Couple Compatibility Quiz',
    badge: 'QUIZ & SCORING',
    badgeVariant: 'success',
    icon: '🎯',
    description: 'Answer thought-provoking questions together to calculate your emotional compatibility score.',
    route: '/games/compatibility-quiz',
  },
  {
    id: 'guess-my-answer',
    title: 'Guess My Answer',
    badge: 'PREDICTION',
    badgeVariant: 'lavender',
    icon: '🔮',
    description: 'One partner secretly answers, the other guesses! Discover how deeply you know each other.',
    route: '/games/guess-my-answer',
  },
  {
    id: 'love-memory-quiz',
    title: 'Love Memory Quiz',
    badge: 'TRIVIA',
    badgeVariant: 'lavender',
    icon: '🕰️',
    description: 'Where was our first trip? What did we wear? Test your shared relationship memory vault.',
    route: '/games/love-memory-quiz',
  },
  {
    id: 'rapid-fire',
    title: 'Rapid Fire',
    badge: 'SYNCHRONIZED TIMER',
    badgeVariant: 'primary',
    icon: '⚡',
    description: '12-second live countdowns! Answer instinctively under pressure without overthinking.',
    route: '/games/rapid-fire',
  },
  {
    id: 'daily-challenge',
    title: 'Daily Couple Challenge',
    badge: 'DAILY STREAK',
    badgeVariant: 'success',
    icon: '🌟',
    description: 'New intimacy-building challenge every single morning. Build your unbroken love streak.',
    route: '/games/daily-challenge',
  },
];

export default function GamesScreen() {
  const router = useRouter();

  return (
    <GradientContainer variant="light">
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.header}>
          <Text style={[typography.h2, styles.title]}>Game Center</Text>
          <Text style={[typography.body, styles.subtitle]}>
            Multiplayer romantic games designed to make you laugh, talk, and bond.
          </Text>
        </View>

        {GAMES.map((game) => (
          <TouchableOpacity
            key={game.id}
            activeOpacity={0.8}
            onPress={() => router.push(game.route as any)}
            style={styles.cardWrapper}
          >
            <GlassCard
              variant={game.isSpecial ? 'glow' : 'default'}
              style={[
                styles.gameCard,
                game.isSpecial && { borderColor: colors.light.primary, borderWidth: 2 },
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

        <View style={{ height: 100 }} />
      </ScrollView>
    </GradientContainer>
  );
}

const styles = StyleSheet.create({
  scroll: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
  },
  header: {
    marginBottom: spacing.lg,
  },
  title: {
    color: colors.light.text,
  },
  subtitle: {
    color: colors.light.textSecondary,
    marginTop: 4,
  },
  cardWrapper: {
    marginBottom: spacing.md,
  },
  gameCard: {
    padding: spacing.md,
  },
  gameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  iconCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: colors.light.surfaceSecondary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  gameIcon: {
    fontSize: 28,
  },
  gameInfo: {
    flex: 1,
  },
  badgeRow: {
    marginBottom: 4,
  },
  gameTitle: {
    color: colors.light.text,
  },
  gameDesc: {
    color: colors.light.textSecondary,
    marginTop: 2,
  },
});
