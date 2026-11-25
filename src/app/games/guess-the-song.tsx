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

const SONGS = [
  {
    title: 'PERFECT',
    artist: 'Ed Sheeran',
    lyrics: "I found a love for me... Darling just dive right in and follow my lead...",
    clue: "A timeless first-dance ballad released in 2017",
  },
  {
    title: 'LOVER',
    artist: 'Taylor Swift',
    lyrics: "Can I go where you go? Can we always be this close forever and ever?",
    clue: "Title track with pastel romantic music video & snowy glass house",
  },
  {
    title: 'ALL OF ME',
    artist: 'John Legend',
    lyrics: "Cause all of me loves all of you... Love your curves and all your edges...",
    clue: "Soulful piano ballad written for Chrissy Teigen in Lake Como",
  },
];

export default function GuessTheSongScreen() {
  const router = useRouter();
  const [index, setIndex] = useState(0);
  const [guess, setGuess] = useState('');
  const [solved, setSolved] = useState(false);
  const [score, setScore] = useState(0);

  const current = SONGS[index];

  const handleGuess = () => {
    if (guess.trim().toUpperCase() === current.title) {
      try { Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success); } catch {}
      setSolved(true);
      setScore(s => s + 1);
    } else {
      Alert.alert('Not quite!', `Hint: The artist is ${current.artist}!`);
    }
  };

  const handleNext = () => {
    setGuess('');
    setSolved(false);
    if (index < SONGS.length - 1) {
      setIndex(i => i + 1);
    } else {
      Alert.alert('Music Lovers! 🎶', `You scored ${score + (solved ? 1 : 0)} of ${SONGS.length}!`, [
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
          <Text style={[typography.h3, styles.title]}>Guess The Song</Text>
          <Badge label={`SONG ${index + 1}`} variant="primary" />
        </View>

        <GlassCard style={styles.card} variant="glow">
          <Badge label="LYRIC EXCERPT 🎵" variant="lavender" />
          <Text style={[typography.romantic, styles.lyricsText]}>
            "{current.lyrics}"
          </Text>

          <View style={styles.clueCard}>
            <Text style={styles.clueLabel}>💡 CLUE:</Text>
            <Text style={styles.clueText}>{current.clue}</Text>
          </View>

          {!solved ? (
            <View style={{ width: '100%', marginTop: spacing.md }}>
              <TextInput
                placeholder="TYPE SONG TITLE..."
                placeholderTextColor={colors.light.textTertiary}
                autoCapitalize="characters"
                value={guess}
                onChangeText={setGuess}
                style={styles.input}
              />
              <Button
                title="Guess Song 🎶"
                onPress={handleGuess}
                style={{ marginTop: spacing.sm, width: '100%' }}
              />
            </View>
          ) : (
            <View style={styles.solvedBox}>
              <Text style={{ fontSize: 40 }}>🎉🎶</Text>
              <Text style={[typography.h2, { color: colors.light.primaryDark, letterSpacing: 2 }]}>
                {current.title}
              </Text>
              <Text style={[typography.body, { color: colors.light.textSecondary }]}>
                by {current.artist}
              </Text>
              <Button
                title={index < SONGS.length - 1 ? 'Next Song ›' : 'Complete Game'}
                onPress={handleNext}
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
  lyricsText: {
    color: colors.light.text,
    textAlign: 'center',
    marginVertical: spacing.lg,
    lineHeight: 28,
  },
  clueCard: {
    backgroundColor: colors.light.surfaceSecondary,
    padding: spacing.md,
    borderRadius: borderRadius.lg,
    width: '100%',
    marginBottom: spacing.md,
  },
  clueLabel: {
    fontSize: 11,
    color: colors.light.primaryDark,
    fontWeight: '800',
  },
  clueText: {
    color: colors.light.textSecondary,
    fontSize: 13,
    marginTop: 2,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderRadius: borderRadius.md,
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
    marginTop: spacing.md,
    width: '100%',
  },
});
