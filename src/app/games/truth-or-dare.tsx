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
import { spacing } from '../../theme/spacing';

type Category = 'romantic' | 'deep' | 'funny' | 'random';

const PROMPTS = {
  truth: {
    romantic: [
      'What was the exact second you realized you were in love with me?',
      'What is a secret romantic daydream you have about our future?',
      'Which physical feature of mine first caught your eye?',
    ],
    deep: [
      'What is an unspoken fear you have that you have never voiced aloud?',
      'How have you changed as a human being since we met?',
      'What moment between us made you feel most emotionally safe?',
    ],
    funny: [
      'What is the absolute weirdest habit of mine you secretly notice?',
      'What is the biggest misunderstanding we had in our first month?',
      'If our relationship was a sitcom, what would the title be?',
    ],
    random: [
      'If we woke up with \$10,000 to spend in 2 hours together, what are we doing?',
      'If you could rename me with a superhero moniker, what would it be?',
    ],
  },
  dare: {
    romantic: [
      'Look into my eyes for 60 seconds without speaking, only smiling.',
      'Kiss me on three different spots of my face and tell me why for each.',
      'Whisper your favorite secret memory of us into my ear.',
    ],
    deep: [
      'Hold both my hands and share one vow you make to me for this upcoming year.',
      'Tell me what you think my soul looks like in three poetic words.',
    ],
    funny: [
      'Do your best impression of me when I lose my keys or phone.',
      'Speak in an over-the-top royal British accent for the next two rounds.',
    ],
    random: [
      'Show me the most embarrassing photo currently sitting on your phone camera roll.',
    ],
  },
};

export default function TruthOrDareScreen() {
  const router = useRouter();
  const [mode, setMode] = useState<'choice' | 'question'>('choice');
  const [type, setType] = useState<'truth' | 'dare'>('truth');
  const [category, setCategory] = useState<Category>('romantic');
  const [currentPrompt, setCurrentPrompt] = useState('');
  const [turn, setTurn] = useState<'You' | 'Partner'>('You');
  const [round, setRound] = useState(1);

  const handlePick = (pickedType: 'truth' | 'dare') => {
    try { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium); } catch {}
    setType(pickedType);
    const pool = PROMPTS[pickedType][category];
    const prompt = pool[Math.floor(Math.random() * pool.length)];
    setCurrentPrompt(prompt);
    setMode('question');
  };

  const handleNextRound = () => {
    setTurn(prev => (prev === 'You' ? 'Partner' : 'You'));
    setRound(r => r + 1);
    setMode('choice');
  };

  return (
    <GradientContainer variant="light">
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.topBar}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <Text style={styles.backBtnText}>‹ Back</Text>
          </TouchableOpacity>
          <Text style={[typography.h3, styles.title]}>Truth or Dare</Text>
          <Badge label={`ROUND ${round}`} variant="primary" />
        </View>

        <View style={styles.turnCard}>
          <Text style={[typography.bodyMedium, styles.turnLabel]}>Current Turn:</Text>
          <Text style={[typography.h3, styles.turnPlayer]}>
            {turn === 'You' ? '👸 Your Turn' : '🤴 Partner\'s Turn'}
          </Text>
        </View>

        {/* Category Picker */}
        <View style={styles.categoryRow}>
          {(['romantic', 'deep', 'funny', 'random'] as Category[]).map(c => (
            <TouchableOpacity
              key={c}
              onPress={() => setCategory(c)}
              style={[
                styles.categoryChip,
                category === c && styles.categoryChipActive,
              ]}
            >
              <Text
                style={[
                  styles.categoryText,
                  category === c && styles.categoryTextActive,
                ]}
              >
                {c.toUpperCase()}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {mode === 'choice' ? (
          <View style={styles.choiceSection}>
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => handlePick('truth')}
              style={styles.choiceCardWrapper}
            >
              <GlassCard style={styles.truthCard} variant="glow">
                <Text style={styles.choiceEmoji}>🕊️</Text>
                <Text style={[typography.h2, styles.choiceTitle]}>TRUTH</Text>
                <Text style={[typography.bodySmall, styles.choiceSub]}>
                  Heart-to-heart revelations & romantic secrets
                </Text>
              </GlassCard>
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => handlePick('dare')}
              style={styles.choiceCardWrapper}
            >
              <GlassCard style={styles.dareCard} variant="glow">
                <Text style={styles.choiceEmoji}>🔥</Text>
                <Text style={[typography.h2, styles.choiceTitle]}>DARE</Text>
                <Text style={[typography.bodySmall, styles.choiceSub]}>
                  Playful intimacy challenges & loving dares
                </Text>
              </GlassCard>
            </TouchableOpacity>
          </View>
        ) : (
          <GlassCard style={styles.promptCard} variant="glow">
            <Badge
              label={`${type.toUpperCase()} • ${category.toUpperCase()}`}
              variant={type === 'truth' ? 'lavender' : 'primary'}
            />
            <Text style={[typography.h3, styles.promptText]}>
              "{currentPrompt}"
            </Text>
            <View style={styles.actionRow}>
              <Button
                title="Completed! Next Turn ›"
                onPress={handleNextRound}
                style={{ flex: 1 }}
              />
            </View>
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
  turnCard: {
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  turnLabel: {
    color: colors.light.textSecondary,
  },
  turnPlayer: {
    color: colors.light.primaryDark,
    marginTop: 2,
  },
  categoryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.lg,
  },
  categoryChip: {
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 20,
    backgroundColor: colors.light.surfaceSecondary,
  },
  categoryChipActive: {
    backgroundColor: colors.light.primary,
  },
  categoryText: {
    fontSize: 10,
    fontWeight: '700',
    color: colors.light.textSecondary,
  },
  categoryTextActive: {
    color: '#FFFFFF',
  },
  choiceSection: {
    gap: spacing.lg,
  },
  choiceCardWrapper: {
    width: '100%',
  },
  truthCard: {
    alignItems: 'center',
    padding: spacing.xl,
    backgroundColor: 'rgba(240, 235, 255, 0.9)',
    borderColor: colors.light.lavender,
    borderWidth: 1.5,
  },
  dareCard: {
    alignItems: 'center',
    padding: spacing.xl,
    backgroundColor: 'rgba(255, 235, 245, 0.9)',
    borderColor: colors.light.primary,
    borderWidth: 1.5,
  },
  choiceEmoji: {
    fontSize: 48,
    marginBottom: spacing.xs,
  },
  choiceTitle: {
    color: colors.light.text,
    fontWeight: '800',
    letterSpacing: 2,
  },
  choiceSub: {
    color: colors.light.textSecondary,
    textAlign: 'center',
    marginTop: spacing.xs,
  },
  promptCard: {
    padding: spacing.xl,
    alignItems: 'center',
    marginTop: spacing.lg,
  },
  promptText: {
    color: colors.light.text,
    textAlign: 'center',
    marginVertical: spacing.xl,
    fontStyle: 'italic',
  },
  actionRow: {
    width: '100%',
  },
});
