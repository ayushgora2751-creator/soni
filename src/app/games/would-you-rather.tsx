import React, { useState } from 'react';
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

interface WYRItem {
  id: number;
  question: string;
  optionA: string;
  optionB: string;
}

const QUESTIONS: WYRItem[] = [
  {
    id: 1,
    question: "For our dream vacation, would you rather...",
    optionA: "Stay in a cozy overwater bungalow in the Maldives 🏝️",
    optionB: "Rent a secret historic castle in the Scottish Highlands 🏰",
  },
  {
    id: 2,
    question: "On a Friday night date, would you rather...",
    optionA: "Cook a multi-course dinner together with jazz & wine 🍷",
    optionB: "Dress up fancy for an intimate candlelit rooftop dinner 🕯️",
  },
  {
    id: 3,
    question: "In our future home, would you rather have...",
    optionA: "A giant sunlit library with floor-to-ceiling bookshelves 📚",
    optionB: "A greenhouse atrium with hammocks and singing birds 🌿",
  },
];

export default function WouldYouRatherScreen() {
  const router = useRouter();
  const [index, setIndex] = useState(0);
  const [userChoice, setUserChoice] = useState<'A' | 'B' | null>(null);
  const [partnerChoice, setPartnerChoice] = useState<'A' | 'B' | null>(null);
  const [revealed, setRevealed] = useState(false);

  const current = QUESTIONS[index];

  const handleSelect = (choice: 'A' | 'B') => {
    try { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium); } catch {}
    setUserChoice(choice);
    // Simulate synchronized partner choice
    const partnerRandomChoice = Math.random() > 0.3 ? choice : (choice === 'A' ? 'B' : 'A');
    setPartnerChoice(partnerRandomChoice);
    setRevealed(true);
  };

  const handleNext = () => {
    setUserChoice(null);
    setPartnerChoice(null);
    setRevealed(false);
    if (index < QUESTIONS.length - 1) {
      setIndex(i => i + 1);
    } else {
      router.back();
    }
  };

  const isMatch = userChoice && partnerChoice && userChoice === partnerChoice;

  return (
    <GradientContainer variant="light">
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.topBar}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <Text style={styles.backBtnText}>‹ Back</Text>
          </TouchableOpacity>
          <Text style={[typography.h3, styles.title]}>Would You Rather?</Text>
          <Badge label={`${index + 1} / ${QUESTIONS.length}`} variant="primary" />
        </View>

        <Text style={[typography.h3, styles.questionText]}>
          {current.question}
        </Text>

        {/* Option A */}
        <TouchableOpacity
          activeOpacity={0.8}
          disabled={revealed}
          onPress={() => handleSelect('A')}
          style={styles.optionWrapper}
        >
          <GlassCard
            style={[
              styles.optionCard,
              userChoice === 'A' && styles.optionSelected,
            ]}
            variant={userChoice === 'A' ? 'glow' : 'default'}
          >
            <Text style={styles.optionTag}>OPTION A</Text>
            <Text style={[typography.h4, styles.optionTitle]}>{current.optionA}</Text>
            {revealed && (
              <View style={styles.voterRow}>
                {userChoice === 'A' && <Text style={styles.votePill}>You picked this</Text>}
                {partnerChoice === 'A' && <Text style={styles.votePillPartner}>Partner picked this</Text>}
              </View>
            )}
          </GlassCard>
        </TouchableOpacity>

        <Text style={styles.orDivider}>— OR —</Text>

        {/* Option B */}
        <TouchableOpacity
          activeOpacity={0.8}
          disabled={revealed}
          onPress={() => handleSelect('B')}
          style={styles.optionWrapper}
        >
          <GlassCard
            style={[
              styles.optionCard,
              userChoice === 'B' && styles.optionSelected,
            ]}
            variant={userChoice === 'B' ? 'glow' : 'default'}
          >
            <Text style={styles.optionTag}>OPTION B</Text>
            <Text style={[typography.h4, styles.optionTitle]}>{current.optionB}</Text>
            {revealed && (
              <View style={styles.voterRow}>
                {userChoice === 'B' && <Text style={styles.votePill}>You picked this</Text>}
                {partnerChoice === 'B' && <Text style={styles.votePillPartner}>Partner picked this</Text>}
              </View>
            )}
          </GlassCard>
        </TouchableOpacity>

        {/* Reveal Results Banner */}
        {revealed && (
          <GlassCard style={styles.resultBanner} variant="accent">
            <Text style={styles.resultEmoji}>{isMatch ? '💖 It\'s a Match! 🎉' : '✨ Different Perspectives! 🌸'}</Text>
            <Text style={[typography.bodySmall, styles.resultText]}>
              {isMatch
                ? 'Your hearts are in complete harmony! You both picked the exact same dream.'
                : 'Opposites attract! Seeing the world through each other\'s eyes is part of the magic.'}
            </Text>
            <Button
              title={index < QUESTIONS.length - 1 ? 'Next Dilemma ›' : 'Finish Quiz'}
              onPress={handleNext}
              style={{ marginTop: spacing.md }}
            />
          </GlassCard>
        )}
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
  questionText: {
    color: colors.light.text,
    textAlign: 'center',
    marginBottom: spacing.xl,
    fontStyle: 'italic',
  },
  optionWrapper: {
    width: '100%',
    marginBottom: spacing.md,
  },
  optionCard: {
    padding: spacing.lg,
  },
  optionSelected: {
    borderColor: colors.light.primary,
    borderWidth: 2,
    backgroundColor: 'rgba(255, 235, 245, 0.95)',
  },
  optionTag: {
    fontSize: 10,
    fontWeight: '800',
    color: colors.light.primaryDark,
    letterSpacing: 1.5,
    marginBottom: 4,
  },
  optionTitle: {
    color: colors.light.text,
    lineHeight: 24,
  },
  orDivider: {
    textAlign: 'center',
    color: colors.light.textSecondary,
    fontWeight: '700',
    marginVertical: spacing.xs,
    fontSize: 12,
  },
  voterRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.md,
  },
  votePill: {
    fontSize: 11,
    backgroundColor: colors.light.primary,
    color: '#FFFFFF',
    fontWeight: '700',
    paddingVertical: 3,
    paddingHorizontal: 8,
    borderRadius: 12,
  },
  votePillPartner: {
    fontSize: 11,
    backgroundColor: colors.light.lavender,
    color: '#FFFFFF',
    fontWeight: '700',
    paddingVertical: 3,
    paddingHorizontal: 8,
    borderRadius: 12,
  },
  resultBanner: {
    alignItems: 'center',
    padding: spacing.lg,
    marginTop: spacing.sm,
  },
  resultEmoji: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.light.primaryDark,
    marginBottom: 4,
  },
  resultText: {
    color: colors.light.text,
    textAlign: 'center',
  },
});
