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

const COLOR_NAMES = ['PINK', 'PURPLE', 'LAVENDER', 'ROSE', 'GOLD'];
const COLOR_VALUES: Record<string, string> = {
  PINK: '#FF75A9',
  PURPLE: '#7956C8',
  LAVENDER: '#B69CFF',
  ROSE: '#E94D91',
  GOLD: '#FFA502',
};

export default function ColorMatchScreen() {
  const router = useRouter();
  const [wordText, setWordText] = useState('PINK');
  const [inkColor, setInkColor] = useState('#7956C8');
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(20);
  const [isPlaying, setIsPlaying] = useState(false);

  const generateRound = () => {
    const text = COLOR_NAMES[Math.floor(Math.random() * COLOR_NAMES.length)];
    const ink = COLOR_NAMES[Math.floor(Math.random() * COLOR_NAMES.length)];
    setWordText(text);
    setInkColor(COLOR_VALUES[ink]);
  };

  useEffect(() => {
    if (!isPlaying) return;

    if (timeLeft <= 0) {
      setIsPlaying(false);
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft(t => t - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [isPlaying, timeLeft]);

  const startGame = () => {
    setScore(0);
    setTimeLeft(20);
    setIsPlaying(true);
    generateRound();
  };

  const handleAnswer = (doesMatch: boolean) => {
    if (!isPlaying) return;
    const isActualMatch = COLOR_VALUES[wordText] === inkColor;

    if (doesMatch === isActualMatch) {
      try { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); } catch {}
      setScore(s => s + 1);
    } else {
      try { Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error); } catch {}
    }
    generateRound();
  };

  return (
    <GradientContainer variant="light">
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.topBar}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <Text style={styles.backBtnText}>‹ Back</Text>
          </TouchableOpacity>
          <Text style={[typography.h3, styles.title]}>Color Match</Text>
          <Badge label={`⏳ ${timeLeft}s`} variant="primary" />
        </View>

        <View style={styles.scoreRow}>
          <Badge label={`SCORE: ${score}`} variant="lavender" />
        </View>

        <GlassCard style={styles.card} variant="glow">
          <Text style={[typography.caption, { color: colors.light.textSecondary }]}>
            DOES THE WORD MATCH THE COLOR OF THE INK?
          </Text>

          <Text style={[styles.wordDisplay, { color: inkColor }]}>
            {wordText}
          </Text>

          {isPlaying && (
            <View style={styles.btnRow}>
              <Button
                title="MATCH! ✓"
                variant="primary"
                onPress={() => handleAnswer(true)}
                style={{ flex: 1 }}
              />
              <Button
                title="NO MATCH ✗"
                variant="outline"
                onPress={() => handleAnswer(false)}
                style={{ flex: 1 }}
              />
            </View>
          )}
        </GlassCard>

        {!isPlaying && (
          <Button
            title={timeLeft === 0 ? "Play Again" : "Start Speed Game"}
            onPress={startGame}
            style={{ marginTop: spacing.xl, width: 260 }}
          />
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
  card: {
    width: 320,
    padding: spacing.xl,
    alignItems: 'center',
  },
  wordDisplay: {
    fontSize: 44,
    fontWeight: '900',
    letterSpacing: 4,
    marginVertical: spacing.xxl,
  },
  btnRow: {
    flexDirection: 'row',
    gap: spacing.md,
    width: '100%',
  },
});
