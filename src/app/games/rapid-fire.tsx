import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { GradientContainer } from '../../components/common/GradientContainer';
import { GlassCard } from '../../components/common/GlassCard';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing } from '../../theme/spacing';

const RAPID_QUESTIONS = [
  "Beach sunset or mountain sunrise?",
  "Spontaneous late night drive or sleepy morning cuddles?",
  "Dessert before dinner or midnight snack raid?",
  "Love letter or surprise flowers?",
];

export default function RapidFireScreen() {
  const router = useRouter();
  const [index, setIndex] = useState(0);
  const [timer, setTimer] = useState(10);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    if (finished) return;
    if (timer <= 0) {
      nextQ();
      return;
    }
    const interval = setInterval(() => {
      setTimer(t => t - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [timer, finished]);

  const nextQ = () => {
    try { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); } catch {}
    if (index < RAPID_QUESTIONS.length - 1) {
      setIndex(i => i + 1);
      setTimer(10);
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
          <Text style={[typography.h3, styles.title]}>Rapid Fire</Text>
          <Badge label={`⏳ ${timer}s`} variant="primary" />
        </View>

        {!finished ? (
          <GlassCard style={styles.card} variant="glow">
            <Text style={styles.timerLarge}>{timer}</Text>
            <Text style={[typography.h3, styles.questionText]}>
              "{RAPID_QUESTIONS[index]}"
            </Text>
            <Button
              title="Next Instinct! ›"
              onPress={nextQ}
              style={{ marginTop: spacing.xl, width: '100%' }}
            />
          </GlassCard>
        ) : (
          <GlassCard style={styles.card} variant="glow">
            <Text style={{ fontSize: 48, marginBottom: 8 }}>⚡❤️</Text>
            <Text style={[typography.h2, { color: colors.light.text }]}>
              Rapid Fire Round Done!
            </Text>
            <Text style={[typography.body, { color: colors.light.textSecondary, textAlign: 'center', marginTop: 8 }]}>
              Answering under pressure reveals pure genuine instincts!
            </Text>
            <Button
              title="Return to Game Center"
              onPress={() => router.back()}
              style={{ marginTop: spacing.xl, width: '100%' }}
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
  timerLarge: {
    fontSize: 64,
    fontWeight: '800',
    color: colors.light.primaryDark,
    marginBottom: spacing.md,
  },
  questionText: {
    color: colors.light.text,
    textAlign: 'center',
    lineHeight: 28,
  },
});
