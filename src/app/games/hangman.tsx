import React, { useState } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { GradientContainer } from '../../components/common/GradientContainer';
import { GlassCard } from '../../components/common/GlassCard';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing, borderRadius } from '../../theme/spacing';

const WORDS = [
  { word: 'SOULMATE', hint: 'Two halves of one beautiful spirit' },
  { word: 'CHERISH', hint: 'To protect and love deeply' },
  { word: 'SANCTUARY', hint: 'Our private peaceful haven together' },
  { word: 'DEVOTION', hint: 'Unwavering loyalty and affectionate care' },
  { word: 'HARMONY', hint: 'Two voices singing the exact same chord' },
];

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

export default function HangmanScreen() {
  const router = useRouter();
  const [wordIdx, setWordIdx] = useState(0);
  const [guessedLetters, setGuessedLetters] = useState<string[]>([]);
  const [livesLeft, setLivesLeft] = useState(6);

  const current = WORDS[wordIdx];
  const currentLetters = current.word.split('');
  const isWon = currentLetters.every(l => guessedLetters.includes(l));
  const isLost = livesLeft <= 0;

  const guessLetter = (letter: string) => {
    if (guessedLetters.includes(letter) || isWon || isLost) return;
    try { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); } catch {}

    setGuessedLetters(prev => [...prev, letter]);

    if (!currentLetters.includes(letter)) {
      setLivesLeft(l => l - 1);
    }
  };

  const nextWord = () => {
    setGuessedLetters([]);
    setLivesLeft(6);
    if (wordIdx < WORDS.length - 1) {
      setWordIdx(w => w + 1);
    } else {
      setWordIdx(0);
    }
  };

  return (
    <GradientContainer variant="light">
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.topBar}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <Text style={styles.backBtnText}>‹ Back</Text>
          </TouchableOpacity>
          <Text style={[typography.h3, styles.title]}>Love Hangman</Text>
          <Badge label={`LIVES: ${'💖'.repeat(livesLeft) || '💔'}`} variant="primary" />
        </View>

        <GlassCard style={styles.card} variant="glow">
          <Badge label={`HINT: ${current.hint}`} variant="lavender" />

          {/* Letter Slots */}
          <View style={styles.slotsRow}>
            {currentLetters.map((char, i) => (
              <View key={i} style={styles.slot}>
                <Text style={styles.slotChar}>
                  {guessedLetters.includes(char) || isLost ? char : ''}
                </Text>
                <View style={styles.underline} />
              </View>
            ))}
          </View>

          {isWon && (
            <View style={styles.endBanner}>
              <Text style={{ fontSize: 36 }}>🎉💕</Text>
              <Text style={[typography.h3, { color: colors.light.success }]}>
                Word Solved with Love!
              </Text>
              <Button title="Next Word ›" onPress={nextWord} style={{ marginTop: spacing.md }} />
            </View>
          )}

          {isLost && (
            <View style={styles.endBanner}>
              <Text style={{ fontSize: 36 }}>🥀</Text>
              <Text style={[typography.h3, { color: colors.light.error }]}>
                Out of Hearts! The word was "{current.word}"
              </Text>
              <Button title="Try Again" onPress={nextWord} style={{ marginTop: spacing.md }} />
            </View>
          )}
        </GlassCard>

        {/* Keyboard */}
        <View style={styles.keyboard}>
          {ALPHABET.map(letter => {
            const used = guessedLetters.includes(letter);
            return (
              <TouchableOpacity
                key={letter}
                disabled={used || isWon || isLost}
                onPress={() => guessLetter(letter)}
                style={[styles.key, used && styles.keyUsed]}
              >
                <Text style={[styles.keyText, used && styles.keyTextUsed]}>{letter}</Text>
              </TouchableOpacity>
            );
          })}
        </View>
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
    marginBottom: spacing.lg,
  },
  slotsRow: {
    flexDirection: 'row',
    gap: 8,
    marginVertical: spacing.xl,
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  slot: {
    alignItems: 'center',
    width: 32,
  },
  slotChar: {
    fontSize: 24,
    fontWeight: '800',
    color: colors.light.primaryDark,
    marginBottom: 4,
    minHeight: 28,
  },
  underline: {
    width: '100%',
    height: 3,
    backgroundColor: colors.light.primary,
    borderRadius: 2,
  },
  endBanner: {
    alignItems: 'center',
    marginTop: spacing.sm,
  },
  keyboard: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 6,
    marginBottom: spacing.xxl,
  },
  key: {
    width: 38,
    height: 42,
    backgroundColor: '#FFFFFF',
    borderRadius: borderRadius.sm,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.light.border,
  },
  keyUsed: {
    backgroundColor: colors.light.surfaceSecondary,
    borderColor: 'transparent',
    opacity: 0.5,
  },
  keyText: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.light.text,
  },
  keyTextUsed: {
    color: colors.light.textTertiary,
  },
});
