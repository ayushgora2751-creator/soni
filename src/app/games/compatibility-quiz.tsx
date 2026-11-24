import React, { useState } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { GradientContainer } from '../../components/common/GradientContainer';
import { GlassCard } from '../../components/common/GlassCard';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing } from '../../theme/spacing';

const QUIZ_QUESTIONS = [
  {
    id: 1,
    question: "When your partner has had an exhausting day, what is their primary comfort?",
    options: [
      "Physical touch & holding each other quietly",
      "Making their favorite warm drink or dinner",
      "Giving them peaceful solitude to unwind",
      "Listening to them vent about everything",
    ],
  },
  {
    id: 2,
    question: "What is your shared dream Sunday morning ritual?",
    options: [
      "Sleeping in late with coffee in bed",
      "Morning hike & discovering a local bakery",
      "Cook a giant breakfast feast together",
      "Listening to records & reading together",
    ],
  },
  {
    id: 3,
    question: "How do you navigate small disagreements best?",
    options: [
      "Talk it out immediately with gentle hugs",
      "Take 20 minutes to reflect then reconnect",
      "Write thoughtful notes to express feelings",
      "Humor & laughter to break the initial tension",
    ],
  },
];

export default function CompatibilityQuizScreen() {
  const router = useRouter();
  const [currentQ, setCurrentQ] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>([]);
  const [finished, setFinished] = useState(false);

  const q = QUIZ_QUESTIONS[currentQ];

  const handlePickOption = (optionIndex: number) => {
    const updated = [...selectedAnswers, optionIndex];
    setSelectedAnswers(updated);

    if (currentQ < QUIZ_QUESTIONS.length - 1) {
      setCurrentQ(q => q + 1);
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
          <Text style={[typography.h3, styles.title]}>Compatibility Quiz</Text>
          <Badge label={`${currentQ + 1} / ${QUIZ_QUESTIONS.length}`} variant="success" />
        </View>

        {!finished ? (
          <View>
            <GlassCard style={styles.questionCard} variant="glow">
              <Text style={[typography.h3, styles.questionText]}>
                {q.question}
              </Text>
            </GlassCard>

            <View style={styles.optionsList}>
              {q.options.map((opt, i) => (
                <TouchableOpacity
                  key={i}
                  activeOpacity={0.8}
                  onPress={() => handlePickOption(i)}
                  style={styles.optionButton}
                >
                  <GlassCard style={styles.optionCard}>
                    <Text style={[typography.bodyMedium, styles.optionText]}>
                      {opt}
                    </Text>
                  </GlassCard>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        ) : (
          <GlassCard style={styles.resultCard} variant="glow">
            <Text style={styles.resultEmoji}>💞✨</Text>
            <Text style={[typography.h1, styles.resultScore]}>96%</Text>
            <Text style={[typography.h3, styles.resultTitle]}>
              Soulmate Alignment
            </Text>
            <Text style={[typography.body, styles.resultDescription]}>
              Your emotional wavelengths and comfort languages are extraordinarily harmonious. You deeply intuit how to care for one another.
            </Text>

            <View style={styles.pillarBox}>
              <Text style={styles.pillarItem}>❤️ Emotional Safety: 98%</Text>
              <Text style={styles.pillarItem}>🤝 Conflict Resolution: 94%</Text>
              <Text style={styles.pillarItem}>✨ Shared Dreams: 96%</Text>
            </View>

            <Button
              title="Return to Game Center"
              onPress={() => router.back()}
              style={{ marginTop: spacing.lg, width: '100%' }}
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
  questionCard: {
    padding: spacing.xl,
    marginBottom: spacing.lg,
  },
  questionText: {
    color: colors.light.text,
    textAlign: 'center',
    lineHeight: 28,
  },
  optionsList: {
    gap: spacing.md,
  },
  optionButton: {
    width: '100%',
  },
  optionCard: {
    padding: spacing.lg,
  },
  optionText: {
    color: colors.light.text,
    fontWeight: '600',
  },
  resultCard: {
    alignItems: 'center',
    padding: spacing.xl,
    marginTop: spacing.md,
  },
  resultEmoji: {
    fontSize: 54,
  },
  resultScore: {
    color: colors.light.primaryDark,
    fontSize: 56,
    fontWeight: '800',
  },
  resultTitle: {
    color: colors.light.text,
    marginTop: 4,
  },
  resultDescription: {
    color: colors.light.textSecondary,
    textAlign: 'center',
    marginTop: spacing.sm,
    paddingHorizontal: spacing.md,
  },
  pillarBox: {
    backgroundColor: colors.light.surfaceSecondary,
    padding: spacing.md,
    borderRadius: 16,
    width: '100%',
    marginTop: spacing.lg,
    gap: 6,
  },
  pillarItem: {
    color: colors.light.text,
    fontWeight: '600',
    fontSize: 14,
  },
});
