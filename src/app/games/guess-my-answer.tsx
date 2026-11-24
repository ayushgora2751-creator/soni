import React, { useState } from 'react';
import { StyleSheet, View, Text, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { useRouter } from 'expo-router';
import { GradientContainer } from '../../components/common/GradientContainer';
import { GlassCard } from '../../components/common/GlassCard';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing, borderRadius } from '../../theme/spacing';

export default function GuessMyAnswerScreen() {
  const router = useRouter();
  const [stage, setStage] = useState<'secret' | 'guess' | 'reveal'>('secret');
  const [secretAnswer, setSecretAnswer] = useState('');
  const [partnerGuess, setPartnerGuess] = useState('');

  const question = "If I could immediately master any musical instrument overnight, which would I choose?";

  const handleSecretSubmit = () => {
    if (!secretAnswer) return;
    setStage('guess');
  };

  const handleGuessSubmit = () => {
    if (!partnerGuess) return;
    setStage('reveal');
  };

  return (
    <GradientContainer variant="light">
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.topBar}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <Text style={styles.backBtnText}>‹ Back</Text>
          </TouchableOpacity>
          <Text style={[typography.h3, styles.title]}>Guess My Answer</Text>
          <Badge label="PREDICTION" variant="lavender" />
        </View>

        <GlassCard style={styles.card} variant="glow">
          <Badge label="THE QUESTION" variant="primary" />
          <Text style={[typography.h3, styles.questionText]}>"{question}"</Text>

          {stage === 'secret' && (
            <View style={{ marginTop: spacing.md }}>
              <Text style={[typography.bodySmall, styles.instruction]}>
                Step 1: Write your true secret answer without letting your partner see!
              </Text>
              <TextInput
                placeholder="e.g. Cello or Acoustic Guitar..."
                value={secretAnswer}
                onChangeText={setSecretAnswer}
                style={styles.input}
              />
              <Button
                title="Lock In Secret Answer 🔒"
                onPress={handleSecretSubmit}
                style={{ marginTop: spacing.md }}
              />
            </View>
          )}

          {stage === 'guess' && (
            <View style={{ marginTop: spacing.md }}>
              <Text style={[typography.bodySmall, styles.instruction]}>
                Step 2: Pass device to Partner (or submit via sync). What do you predict they wrote?
              </Text>
              <TextInput
                placeholder="Guess your partner's answer..."
                value={partnerGuess}
                onChangeText={setPartnerGuess}
                style={styles.input}
              />
              <Button
                title="Reveal Answers ✨"
                onPress={handleGuessSubmit}
                style={{ marginTop: spacing.md }}
              />
            </View>
          )}

          {stage === 'reveal' && (
            <View style={styles.revealBox}>
              <Text style={styles.revealHeader}>THE REVEAL!</Text>
              <View style={styles.answerBox}>
                <Text style={styles.answerLabel}>Original Secret Answer:</Text>
                <Text style={styles.answerValue}>{secretAnswer}</Text>
              </View>
              <View style={styles.answerBox}>
                <Text style={styles.answerLabel}>Partner's Prediction:</Text>
                <Text style={styles.answerValue}>{partnerGuess}</Text>
              </View>
              <Button
                title="Play Another Question"
                onPress={() => {
                  setSecretAnswer('');
                  setPartnerGuess('');
                  setStage('secret');
                }}
                style={{ marginTop: spacing.md }}
              />
            </View>
          )}
        </GlassCard>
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
  },
  questionText: {
    color: colors.light.text,
    marginVertical: spacing.md,
    lineHeight: 28,
  },
  instruction: {
    color: colors.light.textSecondary,
    marginBottom: spacing.sm,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderRadius: borderRadius.lg,
    borderWidth: 1.5,
    borderColor: colors.light.border,
    padding: spacing.md,
    color: colors.light.text,
    fontSize: 16,
  },
  revealBox: {
    alignItems: 'center',
    paddingTop: spacing.md,
    width: '100%',
  },
  revealHeader: {
    fontSize: 18,
    fontWeight: '800',
    color: colors.light.primaryDark,
    marginBottom: spacing.md,
  },
  answerBox: {
    width: '100%',
    backgroundColor: colors.light.surfaceSecondary,
    padding: spacing.md,
    borderRadius: borderRadius.md,
    marginBottom: spacing.sm,
  },
  answerLabel: {
    fontSize: 12,
    color: colors.light.textSecondary,
    fontWeight: '700',
  },
  answerValue: {
    fontSize: 18,
    color: colors.light.text,
    fontWeight: '700',
    marginTop: 2,
  },
});
