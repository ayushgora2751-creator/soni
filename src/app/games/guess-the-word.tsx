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

const ROUNDS = [
  {
    secret: 'SERENDIPITY',
    clues: [
      'Finding something beautiful without looking for it',
      'How we first crossed paths unexpectedly',
      'Starts with S, 11 letters long',
    ],
  },
  {
    secret: 'STARGAZING',
    clues: [
      'An evening activity with cozy blankets outdoors',
      'Looking up at distant lights together in silence',
      'Starts with S, 10 letters',
    ],
  },
  {
    secret: 'BUTTERFLIES',
    clues: [
      'The fluttering feeling in your stomach before a first date',
      'A delicate winged creature and physical sensation of crush',
      'Starts with B, 11 letters',
    ],
  },
];

export default function GuessTheWordScreen() {
  const router = useRouter();
  const [roundIdx, setRoundIdx] = useState(0);
  const [revealedClues, setRevealedClues] = useState(1);
  const [guess, setGuess] = useState('');
  const [solved, setSolved] = useState(false);
  const [score, setScore] = useState(0);

  const current = ROUNDS[roundIdx];

  const handleGuess = () => {
    if (guess.trim().toUpperCase() === current.secret) {
      try { Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success); } catch {}
      setSolved(true);
      const points = 4 - revealedClues;
      setScore(s => s + points);
    } else {
      Alert.alert('Not quite!', 'Try revealing another clue or rethink the hints.');
    }
  };

  const nextClue = () => {
    if (revealedClues < current.clues.length) {
      setRevealedClues(c => c + 1);
    }
  };

  const nextRound = () => {
    setGuess('');
    setSolved(false);
    setRevealedClues(1);
    if (roundIdx < ROUNDS.length - 1) {
      setRoundIdx(r => r + 1);
    } else {
      Alert.alert('All Rounds Complete! 🏆', `Great partnership! Final Score: ${score} points!`, [
        { text: 'Back to Games', onPress: () => router.back() },
      ]);
    }
  };

  return (
    <GradientContainer variant="light">
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.topBar}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <Text style={styles.backBtnText}>‹ Back</Text>
          </TouchableOpacity>
          <Text style={[typography.h3, styles.title]}>Guess The Word</Text>
          <Badge label={`ROUND ${roundIdx + 1}`} variant="primary" />
        </View>

        <GlassCard style={styles.card} variant="glow">
          <Badge label={`SCORE: ${score} PTS`} variant="lavender" />
          <Text style={[typography.h3, styles.cardTitle]}>Partner's Clues</Text>

          <View style={styles.cluesContainer}>
            {current.clues.slice(0, revealedClues).map((clue, i) => (
              <View key={i} style={styles.clueBox}>
                <Text style={styles.clueNum}>Hint #{i + 1}:</Text>
                <Text style={[typography.body, styles.clueText]}>"{clue}"</Text>
              </View>
            ))}
          </View>

          {revealedClues < current.clues.length && !solved && (
            <Button
              title="Give Me Another Hint 🔍"
              variant="outline"
              size="sm"
              onPress={nextClue}
              style={{ marginVertical: spacing.sm }}
            />
          )}

          {!solved ? (
            <View style={{ width: '100%', marginTop: spacing.md }}>
              <TextInput
                placeholder="TYPE YOUR GUESS HERE..."
                placeholderTextColor={colors.light.textTertiary}
                autoCapitalize="characters"
                value={guess}
                onChangeText={setGuess}
                style={styles.input}
              />
              <Button
                title="Submit Guess ✨"
                onPress={handleGuess}
                style={{ marginTop: spacing.sm, width: '100%' }}
              />
            </View>
          ) : (
            <View style={styles.solvedBox}>
              <Text style={{ fontSize: 40 }}>🎉🏆</Text>
              <Text style={[typography.h3, { color: colors.light.success, marginTop: 4 }]}>
                CORRECT!
              </Text>
              <Text style={[typography.h2, { color: colors.light.primaryDark, letterSpacing: 2, marginVertical: 4 }]}>
                {current.secret}
              </Text>
              <Button
                title={roundIdx < ROUNDS.length - 1 ? 'Next Round ›' : 'Complete Game'}
                onPress={nextRound}
                style={{ marginTop: spacing.md, width: '100%' }}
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
    alignItems: 'center',
  },
  cardTitle: {
    color: colors.light.text,
    marginTop: spacing.sm,
    marginBottom: spacing.md,
  },
  cluesContainer: {
    width: '100%',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  clueBox: {
    backgroundColor: colors.light.surfaceSecondary,
    padding: spacing.md,
    borderRadius: borderRadius.lg,
  },
  clueNum: {
    fontSize: 11,
    color: colors.light.primaryDark,
    fontWeight: '700',
  },
  clueText: {
    color: colors.light.text,
    fontStyle: 'italic',
    marginTop: 2,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderRadius: borderRadius.lg,
    borderWidth: 1.5,
    borderColor: colors.light.border,
    padding: spacing.md,
    fontSize: 16,
    color: colors.light.text,
    textAlign: 'center',
    fontWeight: '700',
  },
  solvedBox: {
    alignItems: 'center',
    width: '100%',
    marginTop: spacing.md,
  },
});
