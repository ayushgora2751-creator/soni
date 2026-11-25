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

const PUZZLES = [
  {
    clues: ['💍 Wedding bands', '🌹 Velvet roses', '💌 Sealed love letter', '🎂 Tiered cake'],
    answer: 'ROMANCE',
    letters: 'R O M A N C E P S T L V'.split(' '),
  },
  {
    clues: ['✈️ Boarding passes', '🏖️ Sand dunes', '🏨 Secret villa', '🗺️ Hand-drawn map'],
    answer: 'GETAWAY',
    letters: 'G E T A W A Y R M B K O'.split(' '),
  },
];

export default function FourPicsOneWordScreen() {
  const router = useRouter();
  const [index, setIndex] = useState(0);
  const [slots, setSlots] = useState<string[]>([]);
  const [score, setScore] = useState(0);
  const [solved, setSolved] = useState(false);

  const current = PUZZLES[index];

  const handlePickLetter = (letter: string) => {
    if (slots.length >= current.answer.length) return;
    try { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); } catch {}

    const newSlots = [...slots, letter];
    setSlots(newSlots);

    if (newSlots.length === current.answer.length) {
      if (newSlots.join('') === current.answer) {
        try { Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success); } catch {}
        setSolved(true);
        setScore(s => s + 10);
      } else {
        Alert.alert('Try Again', "That word isn't the common theme!");
      }
    }
  };

  const removeSlot = (slotIdx: number) => {
    setSlots(prev => prev.filter((_, i) => i !== slotIdx));
  };

  const nextPuzzle = () => {
    setSlots([]);
    setSolved(false);
    if (index < PUZZLES.length - 1) {
      setIndex(i => i + 1);
    } else {
      Alert.alert('Completed! 🏆', `You mastered all puzzles with ${score + 10} points!`, [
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
          <Text style={[typography.h3, styles.title]}>4 Clues 1 Word</Text>
          <Badge label={`SCORE: ${score}`} variant="primary" />
        </View>

        {/* 4 Picture / Emoji Clues Grid */}
        <View style={styles.cluesGrid}>
          {current.clues.map((clue, idx) => (
            <GlassCard key={idx} style={styles.clueCard}>
              <Text style={styles.clueText}>{clue}</Text>
            </GlassCard>
          ))}
        </View>

        {/* Answer Slots */}
        <View style={styles.slotsRow}>
          {Array.from({ length: current.answer.length }).map((_, i) => (
            <TouchableOpacity
              key={i}
              onPress={() => removeSlot(i)}
              style={styles.slotBox}
            >
              <Text style={styles.slotLetter}>{slots[i] || ''}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Letter Keyboard Bank */}
        {!solved ? (
          <View style={styles.keyboard}>
            {current.letters.map((char, i) => (
              <TouchableOpacity
                key={i}
                onPress={() => handlePickLetter(char)}
                style={styles.keyBtn}
              >
                <Text style={styles.keyText}>{char}</Text>
              </TouchableOpacity>
            ))}
          </View>
        ) : (
          <GlassCard style={styles.solvedCard} variant="glow">
            <Text style={{ fontSize: 36 }}>🎉🏆</Text>
            <Text style={[typography.h3, { color: colors.light.success, marginTop: 4 }]}>
              CORRECT! {current.answer}
            </Text>
            <Button
              title="Next Puzzle ›"
              onPress={nextPuzzle}
              style={{ marginTop: spacing.md, width: '100%' }}
            />
          </GlassCard>
        )}
      </ScrollView>
    </GradientContainer>
  );
}

const styles = StyleSheet.create({
  scroll: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.md,
    alignItems: 'center',
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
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
  cluesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    width: 320,
    marginBottom: spacing.md,
  },
  clueCard: {
    width: 152,
    height: 70,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xs,
  },
  clueText: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.light.text,
    textAlign: 'center',
  },
  slotsRow: {
    flexDirection: 'row',
    gap: 8,
    marginVertical: spacing.lg,
  },
  slotBox: {
    width: 40,
    height: 44,
    borderRadius: borderRadius.sm,
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: colors.light.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  slotLetter: {
    fontSize: 20,
    fontWeight: '800',
    color: colors.light.primaryDark,
  },
  keyboard: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 8,
    width: 320,
  },
  keyBtn: {
    width: 46,
    height: 46,
    borderRadius: borderRadius.sm,
    backgroundColor: colors.light.surfaceSecondary,
    borderWidth: 1,
    borderColor: colors.light.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  keyText: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.light.text,
  },
  solvedCard: {
    width: 320,
    alignItems: 'center',
    padding: spacing.lg,
    marginTop: spacing.md,
  },
});
