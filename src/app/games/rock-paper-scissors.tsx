import React, { useState } from 'react';
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { GradientContainer } from '../../components/common/GradientContainer';
import { GlassCard } from '../../components/common/GlassCard';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing, borderRadius } from '../../theme/spacing';

type Choice = 'rock' | 'paper' | 'scissors';

const CHOICES: { id: Choice; emoji: string; name: string }[] = [
  { id: 'rock', emoji: '🪨', name: 'Rock' },
  { id: 'paper', emoji: '📄', name: 'Paper' },
  { id: 'scissors', emoji: '✂️', name: 'Scissors' },
];

export default function RockPaperScissorsScreen() {
  const router = useRouter();
  const [userChoice, setUserChoice] = useState<Choice | null>(null);
  const [partnerChoice, setPartnerChoice] = useState<Choice | null>(null);
  const [result, setResult] = useState<string | null>(null);
  const [score, setScore] = useState({ you: 0, partner: 0 });

  const determineWinner = (u: Choice, p: Choice) => {
    if (u === p) return 'Tie';
    if (
      (u === 'rock' && p === 'scissors') ||
      (u === 'paper' && p === 'rock') ||
      (u === 'scissors' && p === 'paper')
    ) {
      return 'You';
    }
    return 'Partner';
  };

  const handlePick = (choice: Choice) => {
    try { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium); } catch {}
    setUserChoice(choice);

    // Simulated randomized choice
    const partnerOpts: Choice[] = ['rock', 'paper', 'scissors'];
    const pChoice = partnerOpts[Math.floor(Math.random() * partnerOpts.length)];
    setPartnerChoice(pChoice);

    const winner = determineWinner(choice, pChoice);
    if (winner === 'You') {
      setResult('You Won This Bout! 🎉');
      setScore(s => ({ ...s, you: s.you + 1 }));
      try { Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success); } catch {}
    } else if (winner === 'Partner') {
      setResult('Partner Took This One! 💜');
      setScore(s => ({ ...s, partner: s.partner + 1 }));
    } else {
      setResult("It's a Standoff Tie! 🤝");
    }
  };

  const resetGame = () => {
    setUserChoice(null);
    setPartnerChoice(null);
    setResult(null);
  };

  return (
    <GradientContainer variant="light">
      <View style={styles.container}>
        <View style={styles.topBar}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <Text style={styles.backBtnText}>‹ Back</Text>
          </TouchableOpacity>
          <Text style={[typography.h3, styles.title]}>Rock Paper Scissors</Text>
          <Badge label="QUICK 1V1" variant="primary" />
        </View>

        {/* Score Board */}
        <View style={styles.scoreRow}>
          <View style={styles.scorePill}>
            <Text style={styles.scoreLabel}>You</Text>
            <Text style={styles.scoreNum}>{score.you}</Text>
          </View>
          <Text style={styles.vsText}>VS</Text>
          <View style={styles.scorePill}>
            <Text style={styles.scoreLabel}>Partner</Text>
            <Text style={styles.scoreNum}>{score.partner}</Text>
          </View>
        </View>

        {/* Arena Card */}
        <GlassCard style={styles.arenaCard} variant="glow">
          <View style={styles.arenaHands}>
            <View style={styles.fighterSide}>
              <Text style={styles.handEmoji}>
                {userChoice ? CHOICES.find(c => c.id === userChoice)?.emoji : '❔'}
              </Text>
              <Text style={styles.fighterName}>You</Text>
            </View>

            <Text style={styles.lightning}>⚡</Text>

            <View style={styles.fighterSide}>
              <Text style={styles.handEmoji}>
                {partnerChoice ? CHOICES.find(c => c.id === partnerChoice)?.emoji : '❔'}
              </Text>
              <Text style={styles.fighterName}>Partner</Text>
            </View>
          </View>

          {result && (
            <View style={styles.resultBanner}>
              <Text style={[typography.h3, styles.resultText]}>{result}</Text>
            </View>
          )}
        </GlassCard>

        {/* Choices Buttons */}
        <View style={styles.choicesRow}>
          {CHOICES.map(c => (
            <TouchableOpacity
              key={c.id}
              activeOpacity={0.8}
              onPress={() => handlePick(c.id)}
              style={styles.choiceBtn}
            >
              <GlassCard style={styles.choiceInner}>
                <Text style={styles.choiceEmoji}>{c.emoji}</Text>
                <Text style={styles.choiceLabel}>{c.name}</Text>
              </GlassCard>
            </TouchableOpacity>
          ))}
        </View>

        {result && (
          <Button
            title="Next Round ›"
            onPress={resetGame}
            style={{ marginTop: spacing.lg, width: '100%', maxWidth: 260, alignSelf: 'center' }}
          />
        )}
      </View>
    </GradientContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.lg,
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
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: spacing.lg,
    marginBottom: spacing.lg,
  },
  scorePill: {
    backgroundColor: colors.light.surfaceSecondary,
    paddingVertical: 6,
    paddingHorizontal: 18,
    borderRadius: borderRadius.round,
    alignItems: 'center',
  },
  scoreLabel: {
    fontSize: 11,
    color: colors.light.textSecondary,
    fontWeight: '700',
  },
  scoreNum: {
    fontSize: 18,
    color: colors.light.primaryDark,
    fontWeight: '800',
  },
  vsText: {
    fontSize: 14,
    fontWeight: '800',
    color: colors.light.lavender,
  },
  arenaCard: {
    padding: spacing.xl,
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  arenaHands: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    width: '100%',
  },
  fighterSide: {
    alignItems: 'center',
  },
  handEmoji: {
    fontSize: 64,
    marginBottom: 4,
  },
  fighterName: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.light.textSecondary,
  },
  lightning: {
    fontSize: 32,
  },
  resultBanner: {
    marginTop: spacing.lg,
    backgroundColor: colors.light.surfaceSecondary,
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: borderRadius.round,
  },
  resultText: {
    color: colors.light.primaryDark,
    textAlign: 'center',
  },
  choicesRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  choiceBtn: {
    flex: 1,
  },
  choiceInner: {
    alignItems: 'center',
    padding: spacing.md,
  },
  choiceEmoji: {
    fontSize: 36,
    marginBottom: 4,
  },
  choiceLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.light.text,
  },
});
