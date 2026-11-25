import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { GradientContainer } from '../../components/common/GradientContainer';
import { GlassCard } from '../../components/common/GlassCard';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing, borderRadius } from '../../theme/spacing';

const EMOJIS = ['💖', '🌹', '💍', '💌', '🧸', '🍫', '🥂', '🕊️'];

interface CardItem {
  id: number;
  emoji: string;
  isFlipped: boolean;
  isMatched: boolean;
}

export default function MemoryMatchScreen() {
  const router = useRouter();
  const [cards, setCards] = useState<CardItem[]>([]);
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [matches, setMatches] = useState(0);

  const initGame = () => {
    const deck = [...EMOJIS, ...EMOJIS]
      .sort(() => Math.random() - 0.5)
      .map((emoji, idx) => ({
        id: idx,
        emoji,
        isFlipped: false,
        isMatched: false,
      }));
    setCards(deck);
    setFlippedIndices([]);
    setMoves(0);
    setMatches(0);
  };

  useEffect(() => {
    initGame();
  }, []);

  const handleCardPress = (idx: number) => {
    if (cards[idx].isFlipped || cards[idx].isMatched || flippedIndices.length === 2) {
      return;
    }
    try { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); } catch {}

    const newFlipped = [...flippedIndices, idx];
    const newCards = [...cards];
    newCards[idx].isFlipped = true;
    setCards(newCards);
    setFlippedIndices(newFlipped);

    if (newFlipped.length === 2) {
      setMoves(m => m + 1);
      const [first, second] = newFlipped;
      if (newCards[first].emoji === newCards[second].emoji) {
        // Match!
        try { Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success); } catch {}
        newCards[first].isMatched = true;
        newCards[second].isMatched = true;
        setCards(newCards);
        setMatches(m => m + 1);
        setFlippedIndices([]);
      } else {
        // Not a match, flip back after 800ms
        setTimeout(() => {
          newCards[first].isFlipped = false;
          newCards[second].isFlipped = false;
          setCards([...newCards]);
          setFlippedIndices([]);
        }, 800);
      }
    }
  };

  const isComplete = matches === EMOJIS.length;

  return (
    <GradientContainer variant="light">
      <View style={styles.container}>
        <View style={styles.topBar}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <Text style={styles.backBtnText}>‹ Back</Text>
          </TouchableOpacity>
          <Text style={[typography.h3, styles.title]}>Memory Match</Text>
          <Badge label={`MOVES: ${moves}`} variant="primary" />
        </View>

        <View style={styles.matchScoreRow}>
          <Badge label={`PAIRS FOUND: ${matches} / ${EMOJIS.length}`} variant="lavender" />
        </View>

        {/* 4x4 Grid */}
        <View style={styles.grid}>
          {cards.map((c, i) => (
            <TouchableOpacity
              key={c.id}
              activeOpacity={0.8}
              onPress={() => handleCardPress(i)}
              style={styles.cardCol}
            >
              <GlassCard
                style={[
                  styles.cardBox,
                  (c.isFlipped || c.isMatched) && styles.cardFlipped,
                  c.isMatched && styles.cardMatched,
                ]}
              >
                <Text style={styles.cardEmoji}>
                  {c.isFlipped || c.isMatched ? c.emoji : '💌'}
                </Text>
              </GlassCard>
            </TouchableOpacity>
          ))}
        </View>

        {isComplete && (
          <GlassCard style={styles.victoryCard} variant="glow">
            <Text style={{ fontSize: 40 }}>🏆💕</Text>
            <Text style={[typography.h3, { color: colors.light.primaryDark, marginTop: 4 }]}>
              All Pairs Reunited!
            </Text>
            <Text style={[typography.bodySmall, { color: colors.light.textSecondary }]}>
              Completed with love in {moves} moves!
            </Text>
            <Button title="Play Again" onPress={initGame} style={{ marginTop: spacing.md }} />
          </GlassCard>
        )}
      </View>
    </GradientContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: spacing.md,
    paddingTop: spacing.md,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  backBtn: {
    padding: spacing.xs,
  },
  backBtnText: {
    color: colors.light.text,
    fontSize: 18,
    fontWeight: '700',
  },
  title: {
    color: colors.light.text,
  },
  matchScoreRow: {
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 8,
    alignSelf: 'center',
    width: 320,
  },
  cardCol: {
    width: 72,
    height: 72,
  },
  cardBox: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 0,
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: colors.light.border,
  },
  cardFlipped: {
    backgroundColor: colors.light.surfaceSecondary,
    borderColor: colors.light.primary,
  },
  cardMatched: {
    backgroundColor: colors.light.successLight,
    borderColor: colors.light.success,
  },
  cardEmoji: {
    fontSize: 30,
  },
  victoryCard: {
    alignItems: 'center',
    marginTop: spacing.lg,
    padding: spacing.lg,
    maxWidth: 320,
    alignSelf: 'center',
    width: '100%',
  },
});
