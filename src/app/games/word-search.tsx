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

const GRID_LETTERS = [
  ['H', 'E', 'A', 'R', 'T', 'S', 'P', 'R'],
  ['O', 'R', 'O', 'S', 'E', 'S', 'O', 'O'],
  ['N', 'K', 'I', 'S', 'S', 'E', 'S', 'M'],
  ['E', 'D', 'A', 'T', 'E', 'N', 'W', 'A'],
  ['Y', 'C', 'U', 'D', 'D', 'L', 'E', 'N'],
  ['M', 'A', 'G', 'I', 'C', 'O', 'E', 'C'],
  ['F', 'O', 'R', 'E', 'V', 'E', 'R', 'E'],
  ['L', 'O', 'V', 'E', 'U', 'X', 'T', 'Z'],
];

const TARGET_WORDS = ['HEARTS', 'ROSES', 'KISSES', 'CUDDLE', 'MAGIC', 'FOREVER', 'LOVE'];

export default function WordSearchScreen() {
  const router = useRouter();
  const [foundWords, setFoundWords] = useState<string[]>([]);
  const [selectedCells, setSelectedCells] = useState<string[]>([]);

  const handleCellPress = (r: number, c: number) => {
    const key = `${r}-${c}`;
    try { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); } catch {}

    const newSelected = selectedCells.includes(key)
      ? selectedCells.filter(k => k !== key)
      : [...selectedCells, key];

    setSelectedCells(newSelected);

    // Read selected letters
    const word = newSelected
      .map(k => {
        const [row, col] = k.split('-').map(Number);
        return GRID_LETTERS[row][col];
      })
      .join('');

    // Check if matches target word
    if (TARGET_WORDS.includes(word) && !foundWords.includes(word)) {
      try { Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success); } catch {}
      setFoundWords(prev => [...prev, word]);
      setSelectedCells([]);
    }
  };

  const isComplete = foundWords.length >= TARGET_WORDS.length;

  return (
    <GradientContainer variant="light">
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.topBar}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <Text style={styles.backBtnText}>‹ Back</Text>
          </TouchableOpacity>
          <Text style={[typography.h3, styles.title]}>Word Search</Text>
          <Badge label={`${foundWords.length} / ${TARGET_WORDS.length}`} variant="primary" />
        </View>

        {/* Word Bank */}
        <View style={styles.wordBank}>
          {TARGET_WORDS.map(w => {
            const isFound = foundWords.includes(w);
            return (
              <View key={w} style={[styles.wordTag, isFound && styles.wordTagFound]}>
                <Text style={[styles.wordTagText, isFound && styles.wordTagTextFound]}>
                  {isFound ? `✓ ${w}` : w}
                </Text>
              </View>
            );
          })}
        </View>

        {/* 8x8 Word Grid */}
        <GlassCard style={styles.gridCard} variant="glow">
          <View style={styles.grid}>
            {GRID_LETTERS.map((row, r) => (
              <View key={r} style={styles.row}>
                {row.map((letter, c) => {
                  const key = `${r}-${c}`;
                  const isSelected = selectedCells.includes(key);

                  return (
                    <TouchableOpacity
                      key={c}
                      activeOpacity={0.7}
                      onPress={() => handleCellPress(r, c)}
                      style={[styles.cell, isSelected && styles.cellSelected]}
                    >
                      <Text style={[styles.cellLetter, isSelected && styles.cellLetterSelected]}>
                        {letter}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            ))}
          </View>
        </GlassCard>

        {isComplete && (
          <GlassCard style={styles.victoryCard} variant="glow">
            <Text style={{ fontSize: 36 }}>🎉🏆</Text>
            <Text style={[typography.h3, { color: colors.light.primaryDark, marginTop: 4 }]}>
              Every Hidden Word Uncovered!
            </Text>
            <Button
              title="Return to Game Center"
              onPress={() => router.back()}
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
  wordBank: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    justifyContent: 'center',
    marginBottom: spacing.md,
    maxWidth: 340,
  },
  wordTag: {
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: borderRadius.sm,
    backgroundColor: colors.light.surfaceSecondary,
  },
  wordTagFound: {
    backgroundColor: colors.light.successLight,
  },
  wordTagText: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.light.textSecondary,
  },
  wordTagTextFound: {
    color: colors.light.success,
  },
  gridCard: {
    width: 336,
    height: 336,
    padding: 6,
  },
  grid: {
    width: '100%',
    height: '100%',
  },
  row: {
    flexDirection: 'row',
    flex: 1,
  },
  cell: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 4,
  },
  cellSelected: {
    backgroundColor: colors.light.primary,
  },
  cellLetter: {
    fontSize: 16,
    fontWeight: '800',
    color: colors.light.text,
  },
  cellLetterSelected: {
    color: '#FFFFFF',
  },
  victoryCard: {
    marginTop: spacing.lg,
    padding: spacing.lg,
    alignItems: 'center',
    width: '100%',
    maxWidth: 320,
  },
});
