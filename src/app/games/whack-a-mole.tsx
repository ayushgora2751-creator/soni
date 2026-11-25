import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { GradientContainer } from '../../components/common/GradientContainer';
import { GlassCard } from '../../components/common/GlassCard';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing, borderRadius } from '../../theme/spacing';

export default function WhackAMoleScreen() {
  const router = useRouter();
  const [activeHole, setActiveHole] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(25);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isPlaying) return;

    if (timeLeft <= 0) {
      setIsPlaying(false);
      setActiveHole(null);
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft(t => t - 1);
    }, 1000);

    const holeTimer = setInterval(() => {
      setActiveHole(Math.floor(Math.random() * 9));
    }, 700);

    return () => {
      clearInterval(timer);
      clearInterval(holeTimer);
    };
  }, [isPlaying, timeLeft]);

  const startGame = () => {
    setScore(0);
    setTimeLeft(25);
    setIsPlaying(true);
  };

  const handleWhack = (index: number) => {
    if (!isPlaying || activeHole !== index) return;
    try { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium); } catch {}
    setScore(s => s + 1);
    setActiveHole(null);
  };

  return (
    <GradientContainer variant="light">
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.topBar}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <Text style={styles.backBtnText}>‹ Back</Text>
          </TouchableOpacity>
          <Text style={[typography.h3, styles.title]}>Whack-A-Heart</Text>
          <Badge label={`⏳ ${timeLeft}s`} variant="primary" />
        </View>

        <View style={styles.scoreRow}>
          <Badge label={`HEARTS CAUGHT: ${score}`} variant="lavender" />
        </View>

        {/* 3x3 Holes Grid */}
        <GlassCard style={styles.boardCard} variant="glow">
          <View style={styles.grid}>
            {Array.from({ length: 9 }).map((_, i) => {
              const isActive = activeHole === i;
              return (
                <TouchableOpacity
                  key={i}
                  activeOpacity={0.7}
                  onPress={() => handleWhack(i)}
                  style={styles.hole}
                >
                  <Text style={styles.moleEmoji}>
                    {isActive ? '💖' : '🕳️'}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </GlassCard>

        {!isPlaying ? (
          <Button
            title={timeLeft === 0 ? "Play Again 💖" : "Start Whacking! ⚡"}
            onPress={startGame}
            style={{ marginTop: spacing.xl, width: 260 }}
          />
        ) : (
          <Text style={[typography.caption, styles.playingHint]}>
            Tap the hearts as soon as they pop out!
          </Text>
        )}
      </ScrollView>
    </GradientContainer>
  );
}

const styles = StyleSheet.create({
  scroll: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.md,
    alignItems: 'center',
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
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
  scoreRow: {
    marginBottom: spacing.md,
  },
  boardCard: {
    width: 320,
    height: 320,
    padding: spacing.md,
  },
  grid: {
    width: '100%',
    height: '100%',
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  hole: {
    width: 86,
    height: 86,
    borderRadius: 43,
    backgroundColor: colors.light.surfaceSecondary,
    borderWidth: 2,
    borderColor: colors.light.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  moleEmoji: {
    fontSize: 42,
  },
  playingHint: {
    color: colors.light.textSecondary,
    marginTop: spacing.md,
  },
});
