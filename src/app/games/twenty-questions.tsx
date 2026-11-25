import React, { useState } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, ScrollView, TextInput, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { GradientContainer } from '../../components/common/GradientContainer';
import { GlassCard } from '../../components/common/GlassCard';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing, borderRadius } from '../../theme/spacing';

export default function TwentyQuestionsScreen() {
  const router = useRouter();
  const [secretWord, setSecretWord] = useState('');
  const [category, setCategory] = useState<'Person' | 'Place' | 'Romantic Memory' | 'Object'>('Romantic Memory');
  const [isLocked, setIsLocked] = useState(false);
  const [questions, setQuestions] = useState<{ q: string; answer: 'Yes' | 'No' | 'Sometimes' | 'Warm' }[]>([]);
  const [currentQ, setCurrentQ] = useState('');
  const [solved, setSolved] = useState(false);

  const maxQuestions = 20;

  const lockWord = () => {
    if (!secretWord.trim()) {
      Alert.alert('Empty Secret', 'Please enter a secret for your partner to guess!');
      return;
    }
    setIsLocked(true);
    try { Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success); } catch {}
  };

  const askQuestion = () => {
    if (!currentQ.trim()) return;
    if (questions.length >= maxQuestions) return;

    // Simulate answer options
    const ansList: ('Yes' | 'No' | 'Sometimes' | 'Warm')[] = ['Yes', 'No', 'Sometimes', 'Warm'];
    const autoAns = ansList[Math.floor(Math.random() * ansList.length)];

    setQuestions(prev => [...prev, { q: currentQ.trim(), answer: autoAns }]);
    setCurrentQ('');
    try { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); } catch {}
  };

  const solveGuess = (guess: string) => {
    if (guess.toLowerCase().trim() === secretWord.toLowerCase().trim()) {
      setSolved(true);
      try { Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success); } catch {}
    } else {
      Alert.alert('Not quite yet!', `"${guess}" isn't it, but you still have ${maxQuestions - questions.length} questions left!`);
    }
  };

  return (
    <GradientContainer variant="light">
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.topBar}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <Text style={styles.backBtnText}>‹ Back</Text>
          </TouchableOpacity>
          <Text style={[typography.h3, styles.title]}>20 Questions</Text>
          <Badge label={`${questions.length} / ${maxQuestions}`} variant="primary" />
        </View>

        {!isLocked ? (
          <GlassCard style={styles.card} variant="glow">
            <Badge label="PARTNER 1: SECRET SETUP" variant="primary" />
            <Text style={[typography.h3, styles.stepTitle]}>Think of a Secret Thought</Text>
            <Text style={[typography.bodySmall, styles.stepDesc]}>
              Choose something meaningful or playful. Your partner gets up to 20 Yes/No questions to deduce it!
            </Text>

            <View style={styles.catRow}>
              {(['Romantic Memory', 'Place', 'Person', 'Object'] as const).map(c => (
                <TouchableOpacity
                  key={c}
                  onPress={() => setCategory(c)}
                  style={[styles.catChip, category === c && styles.catChipActive]}
                >
                  <Text style={[styles.catText, category === c && styles.catTextActive]}>{c}</Text>
                </TouchableOpacity>
              ))}
            </View>

            <TextInput
              placeholder="e.g. Our First Kiss in the Rain 🌧️"
              placeholderTextColor={colors.light.textTertiary}
              value={secretWord}
              onChangeText={setSecretWord}
              style={styles.input}
            />

            <Button
              title="Lock In Secret & Pass to Partner 🔒"
              onPress={lockWord}
              style={{ marginTop: spacing.md, width: '100%' }}
            />
          </GlassCard>
        ) : !solved ? (
          <View style={{ width: '100%', gap: spacing.md }}>
            <GlassCard style={styles.card}>
              <Badge label={`CATEGORY: ${category.toUpperCase()}`} variant="lavender" />
              <Text style={[typography.h4, { color: colors.light.text, marginTop: 4 }]}>
                Ask a Question (Remaining: {maxQuestions - questions.length})
              </Text>

              <View style={styles.askRow}>
                <TextInput
                  placeholder="e.g. Did this happen outdoors?"
                  placeholderTextColor={colors.light.textTertiary}
                  value={currentQ}
                  onChangeText={setCurrentQ}
                  style={[styles.input, { flex: 1, marginBottom: 0 }]}
                />
                <Button title="Ask" size="sm" onPress={askQuestion} />
              </View>

              {/* Guess the word button */}
              <TouchableOpacity
                onPress={() => {
                  Alert.prompt
                    ? Alert.prompt('Make your final guess', 'What is the secret?', [
                        { text: 'Cancel', style: 'cancel' },
                        { text: 'Guess', onPress: text => text && solveGuess(text) },
                      ])
                    : solveGuess(secretWord); // fallback for web
                }}
                style={styles.guessBtn}
              >
                <Text style={styles.guessBtnText}>💡 Ready to guess the answer?</Text>
              </TouchableOpacity>
            </GlassCard>

            {/* Questions Trail */}
            <GlassCard style={styles.card}>
              <Text style={[typography.caption, { color: colors.light.textSecondary, marginBottom: 8 }]}>
                QUESTION LOG
              </Text>
              {questions.length === 0 ? (
                <Text style={[typography.bodySmall, { color: colors.light.textTertiary, fontStyle: 'italic' }]}>
                  No questions asked yet. Start probing!
                </Text>
              ) : (
                questions.map((item, idx) => (
                  <View key={idx} style={styles.qLogItem}>
                    <Text style={styles.qLogText}>
                      #{idx + 1}: {item.q}
                    </Text>
                    <Badge
                      label={item.answer}
                      variant={item.answer === 'Yes' || item.answer === 'Warm' ? 'success' : 'lavender'}
                    />
                  </View>
                ))
              )}
            </GlassCard>
          </View>
        ) : (
          <GlassCard style={styles.card} variant="glow">
            <Text style={{ fontSize: 50, marginBottom: 8 }}>🎉✨🧠</Text>
            <Text style={[typography.h2, { color: colors.light.text, textAlign: 'center' }]}>
              Mind Reader!
            </Text>
            <Text style={[typography.body, { color: colors.light.primaryDark, fontWeight: '700', marginTop: 4 }]}>
              The Secret was: "{secretWord}"
            </Text>
            <Text style={[typography.bodySmall, { color: colors.light.textSecondary, textAlign: 'center', marginTop: 8 }]}>
              Solved in only {questions.length} questions!
            </Text>
            <Button
              title="Play New Round"
              onPress={() => {
                setSecretWord('');
                setQuestions([]);
                setIsLocked(false);
                setSolved(false);
              }}
              style={{ marginTop: spacing.lg, width: '100%' }}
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
  stepTitle: {
    color: colors.light.text,
    marginVertical: spacing.xs,
  },
  stepDesc: {
    color: colors.light.textSecondary,
    marginBottom: spacing.md,
  },
  catRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginBottom: spacing.md,
  },
  catChip: {
    paddingVertical: 5,
    paddingHorizontal: 12,
    borderRadius: 16,
    backgroundColor: colors.light.surfaceSecondary,
  },
  catChipActive: {
    backgroundColor: colors.light.primary,
  },
  catText: {
    fontSize: 11,
    color: colors.light.textSecondary,
    fontWeight: '700',
  },
  catTextActive: {
    color: '#FFFFFF',
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderRadius: borderRadius.lg,
    borderWidth: 1.5,
    borderColor: colors.light.border,
    padding: spacing.md,
    fontSize: 15,
    color: colors.light.text,
  },
  askRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.sm,
    alignItems: 'center',
  },
  guessBtn: {
    marginTop: spacing.md,
    paddingVertical: 8,
    alignItems: 'center',
  },
  guessBtnText: {
    color: colors.light.primaryDark,
    fontWeight: '700',
    fontSize: 14,
  },
  qLogItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 6,
    borderBottomWidth: 1,
    borderBottomColor: colors.light.borderLight,
  },
  qLogText: {
    fontSize: 13,
    color: colors.light.text,
    flex: 1,
  },
});
