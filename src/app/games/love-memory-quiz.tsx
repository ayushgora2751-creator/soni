import React, { useState } from 'react';
import { StyleSheet, View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { GradientContainer } from '../../components/common/GradientContainer';
import { GlassCard } from '../../components/common/GlassCard';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing } from '../../theme/spacing';

const MEMORY_QUESTIONS = [
  {
    q: "Where was our very first official date together?",
    opts: ["The corner coffee roaster", "Italian bistro with checked tablecloths", "Evening walk in the botanic gardens", "Cozy movie theater in town"],
    ans: 0,
  },
  {
    q: "What music album or artist played on our first long road trip?",
    opts: ["Taylor Swift / Folklore", "Coldplay / Parachutes", "Lofi Sunset Beats", "Fleetwood Mac / Rumours"],
    ans: 2,
  },
  {
    q: "What was the very first gift I ever surprised you with?",
    opts: ["A customized silver bracelet", "A signed favorite novel", "A handmade scrapbook with notes", "A box of artisanal chocolates"],
    ans: 1,
  },
];

export default function LoveMemoryQuizScreen() {
  const router = useRouter();
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const current = MEMORY_QUESTIONS[index];

  const handlePick = (optIdx: number) => {
    if (optIdx === current.ans) setScore(s => s + 1);

    if (index < MEMORY_QUESTIONS.length - 1) {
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
          <Text style={[typography.h3, styles.title]}>Love Memory Quiz</Text>
          <Badge label={`QUESTION ${index + 1}`} variant="primary" />
        </View>

        {!finished ? (
          <GlassCard style={styles.card} variant="glow">
            <Text style={[typography.h3, styles.questionText]}>
              "{current.q}"
            </Text>

            <View style={styles.optsList}>
              {current.opts.map((opt, i) => (
                <TouchableOpacity
                  key={i}
                  activeOpacity={0.8}
                  onPress={() => handlePick(i)}
                  style={styles.optBtn}
                >
                  <GlassCard style={styles.optCard}>
                    <Text style={[typography.bodyMedium, styles.optText]}>
                      {opt}
                    </Text>
                  </GlassCard>
                </TouchableOpacity>
              ))}
            </View>
          </GlassCard>
        ) : (
          <GlassCard style={styles.card} variant="glow">
            <Text style={styles.doneEmoji}>🏆✨</Text>
            <Text style={[typography.h2, styles.doneTitle]}>
              Memory Master!
            </Text>
            <Text style={[typography.body, styles.doneScore]}>
              You remembered {score} of {MEMORY_QUESTIONS.length} precious milestones perfectly!
            </Text>
            <Button
              title="Return to Game Center"
              onPress={() => router.back()}
              style={{ marginTop: spacing.lg }}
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
  card: {
    padding: spacing.xl,
    alignItems: 'center',
  },
  questionText: {
    color: colors.light.text,
    textAlign: 'center',
    marginBottom: spacing.xl,
  },
  optsList: {
    width: '100%',
    gap: spacing.md,
  },
  optBtn: {
    width: '100%',
  },
  optCard: {
    padding: spacing.md,
  },
  optText: {
    color: colors.light.text,
    fontWeight: '600',
  },
  doneEmoji: {
    fontSize: 48,
    marginBottom: spacing.xs,
  },
  doneTitle: {
    color: colors.light.text,
  },
  doneScore: {
    color: colors.light.textSecondary,
    textAlign: 'center',
    marginTop: spacing.xs,
  },
});
