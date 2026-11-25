import React, { useState } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, ScrollView, TextInput } from 'react-native';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { GradientContainer } from '../../components/common/GradientContainer';
import { GlassCard } from '../../components/common/GlassCard';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing, borderRadius } from '../../theme/spacing';

interface TriviaQuestion {
  id: number;
  target: 'You' | 'Partner';
  prompt: string;
  options: string[];
}

const QUESTIONS: TriviaQuestion[] = [
  {
    id: 1,
    target: 'Partner',
    prompt: "What is your partner's ultimate comfort food when stressed?",
    options: ['Creamy Pasta / Mac & Cheese 🧀', 'Warm Soup / Ramen 🍜', 'Decadent Chocolate / Ice Cream 🍨', 'Crispy Pizza / Fries 🍕'],
  },
  {
    id: 2,
    target: 'You',
    prompt: "What would your partner say is your most adorable habit?",
    options: ['The dance you do when good food arrives 💃', 'How you talk in your sleep 😴', 'Your morning sleepy squint 👀', 'Humming without noticing 🎶'],
  },
  {
    id: 3,
    target: 'Partner',
    prompt: "Which destination is at the very top of your partner's bucket list?",
    options: ['Northern Lights in Norway 🌌', 'Cherry blossoms in Kyoto 🌸', 'Cozy cabin in Switzerland 🏔️', 'Sunset sail in Amalfi ⛵'],
  },
  {
    id: 4,
    target: 'You',
    prompt: "How does your partner recharge after an exhausting week?",
    options: ['Total quiet reading / games in bed 📖', 'Long drive with loud music 🚗', 'A warm bubble bath & candles 🛁', 'Cuddles & binge watching our show 📺'],
  },
  {
    id: 5,
    target: 'Partner',
    prompt: "What is your partner's biggest pet peeve?",
    options: ['Loud chewing or tapping 🔊', 'People running late ⏰', 'Slow walkers or cluttered counters 🐢', 'Interrupting a movie plot 🎬'],
  },
];

export default function WhoKnowsWhomBetterScreen() {
  const router = useRouter();
  const [index, setIndex] = useState(0);
  const [userScore, setUserScore] = useState(0);
  const [partnerScore, setPartnerScore] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [isMatch, setIsMatch] = useState(false);
  const [finished, setFinished] = useState(false);

  const current = QUESTIONS[index];

  const handleSelect = (idx: number) => {
    if (revealed) return;
    try { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium); } catch {}
    setSelectedOpt(idx);
    const matched = Math.random() > 0.35; // simulated sync outcome
    setIsMatch(matched);
    setRevealed(true);

    if (matched) {
      if (current.target === 'Partner') {
        setUserScore(s => s + 1);
      } else {
        setPartnerScore(s => s + 1);
      }
    }
  };

  const handleNext = () => {
    setSelectedOpt(null);
    setRevealed(false);
    if (index < QUESTIONS.length - 1) {
      setIndex(i => i + 1);
    } else {
      setFinished(true);
    }
  };

  return (
    <GradientContainer variant="light">
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.topBar}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <Text style={styles.backBtnText}>‹ Back</Text>
          </TouchableOpacity>
          <Text style={[typography.h3, styles.title]}>Who Knows Whom</Text>
          <Badge label={`${index + 1} / ${QUESTIONS.length}`} variant="primary" />
        </View>

        {/* Score Board */}
        <View style={styles.scoreRow}>
          <View style={styles.scorePill}>
            <Text style={styles.scoreLabel}>You Knew</Text>
            <Text style={styles.scoreNum}>{userScore} pts</Text>
          </View>
          <Text style={styles.vsText}>VS</Text>
          <View style={styles.scorePill}>
            <Text style={styles.scoreLabel}>Partner Knew</Text>
            <Text style={styles.scoreNum}>{partnerScore} pts</Text>
          </View>
        </View>

        {!finished ? (
          <GlassCard style={styles.card} variant="glow">
            <Badge
              label={`GUESSING ABOUT: ${current.target.toUpperCase()}`}
              variant={current.target === 'Partner' ? 'primary' : 'lavender'}
            />
            <Text style={[typography.h3, styles.promptText]}>"{current.prompt}"</Text>

            <View style={styles.optionsList}>
              {current.options.map((opt, i) => {
                const isSelected = selectedOpt === i;
                return (
                  <TouchableOpacity
                    key={i}
                    activeOpacity={0.8}
                    disabled={revealed}
                    onPress={() => handleSelect(i)}
                    style={styles.optBtn}
                  >
                    <GlassCard
                      style={[
                        styles.optCard,
                        isSelected && (isMatch ? styles.optCorrect : styles.optPicked),
                      ]}
                    >
                      <Text style={[typography.bodyMedium, styles.optText]}>{opt}</Text>
                    </GlassCard>
                  </TouchableOpacity>
                );
              })}
            </View>

            {revealed && (
              <View style={styles.revealBanner}>
                <Text style={styles.revealTitle}>
                  {isMatch ? '🎯 SPOT ON! You know each other so well!' : '💭 Oh so close! Good conversation starter!'}
                </Text>
                <Button
                  title={index < QUESTIONS.length - 1 ? 'Next Question ›' : 'See Final Tally 🏆'}
                  onPress={handleNext}
                  style={{ marginTop: spacing.md, width: '100%' }}
                />
              </View>
            )}
          </GlassCard>
        ) : (
          <GlassCard style={styles.card} variant="glow">
            <Text style={styles.finalEmoji}>👑💕</Text>
            <Text style={[typography.h2, styles.finalTitle]}>Trophy of Knowledge!</Text>
            <Text style={[typography.body, styles.finalSub]}>
              Final Score: You ({userScore}) — Partner ({partnerScore})
            </Text>
            <Text style={[typography.caption, { color: colors.light.textSecondary, textAlign: 'center', marginTop: 8 }]}>
              Whether tied or close, you both pay attention to the little things that matter most.
            </Text>
            <Button
              title="Play Again"
              onPress={() => {
                setIndex(0);
                setUserScore(0);
                setPartnerScore(0);
                setFinished(false);
              }}
              style={{ marginTop: spacing.lg, width: '100%' }}
            />
            <Button
              title="Return to Game Center"
              variant="outline"
              onPress={() => router.back()}
              style={{ marginTop: spacing.xs, width: '100%' }}
            />
          </GlassCard>
        )}
        <View style={{ height: 60 }} />
      </ScrollView>
    </GradientContainer>
  );
}

const styles = StyleSheet.create({
  scroll: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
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
    marginBottom: spacing.md,
  },
  scorePill: {
    backgroundColor: colors.light.surfaceSecondary,
    paddingVertical: 6,
    paddingHorizontal: 16,
    borderRadius: borderRadius.round,
    alignItems: 'center',
  },
  scoreLabel: {
    fontSize: 11,
    color: colors.light.textSecondary,
    fontWeight: '600',
  },
  scoreNum: {
    fontSize: 15,
    color: colors.light.primaryDark,
    fontWeight: '800',
  },
  vsText: {
    fontSize: 12,
    fontWeight: '800',
    color: colors.light.lavender,
  },
  card: {
    padding: spacing.xl,
    alignItems: 'center',
  },
  promptText: {
    color: colors.light.text,
    textAlign: 'center',
    marginVertical: spacing.lg,
  },
  optionsList: {
    width: '100%',
    gap: spacing.sm,
  },
  optBtn: {
    width: '100%',
  },
  optCard: {
    padding: spacing.md,
  },
  optPicked: {
    borderColor: colors.light.lavender,
    borderWidth: 2,
    backgroundColor: 'rgba(182, 156, 255, 0.15)',
  },
  optCorrect: {
    borderColor: colors.light.success,
    borderWidth: 2,
    backgroundColor: colors.light.successLight,
  },
  optText: {
    color: colors.light.text,
    fontWeight: '600',
  },
  revealBanner: {
    marginTop: spacing.md,
    width: '100%',
    alignItems: 'center',
  },
  revealTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.light.primaryDark,
    textAlign: 'center',
  },
  finalEmoji: {
    fontSize: 54,
    marginBottom: 8,
  },
  finalTitle: {
    color: colors.light.text,
  },
  finalSub: {
    color: colors.light.primaryDark,
    fontWeight: '700',
    marginTop: 6,
  },
});
