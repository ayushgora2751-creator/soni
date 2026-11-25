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

// 3x3 Sliding Love Puzzle
const SOLVED = [1, 2, 3, 4, 5, 6, 7, 8, 0];

export default function JigsawPuzzleScreen() {
  const router = useRouter();
  const [board, setBoard] = useState<number[]>([1, 2, 3, 4, 0, 5, 7, 8, 6]);
  const [moves, setMoves] = useState(0);

  const EMOJI_MAP: Record<number, string> = {
    1: '💖', 2: '🌹', 3: '💍',
    4: '💌', 5: '🧸', 6: '🥂',
    7: '🕊️', 8: '✨', 0: '',
  };

  const isSolved = board.every((val, idx) => val === SOLVED[idx]);

  const handleTilePress = (index: number) => {
    if (isSolved) return;
    const emptyIndex = board.indexOf(0);

    const validMoves = [
      emptyIndex - 3, // up
      emptyIndex + 3, // down
      emptyIndex % 3 !== 0 ? emptyIndex - 1 : -1, // left
      emptyIndex % 3 !== 2 ? emptyIndex + 1 : -1, // right
    ];

    if (validMoves.includes(index)) {
      try { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); } catch {}
      const newBoard = [...board];
      newBoard[emptyIndex] = newBoard[index];
      newBoard[index] = 0;
      setBoard(newBoard);
      setMoves(m => m + 1);

      if (newBoard.every((val, idx) => val === SOLVED[idx])) {
        try { Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success); } catch {}
      }
    }
  };

  const shuffle = () => {
    setBoard([2, 8, 3, 1, 6, 4, 7, 0, 5]);
    setMoves(0);
  };

  return (
    <GradientContainer variant="light">
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.topBar}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <Text style={styles.backBtnText}>‹ Back</Text>
          </TouchableOpacity>
          <Text style={[typography.h3, styles.title]}>Jigsaw Love Puzzle</Text>
          <TouchableOpacity onPress={shuffle} style={styles.resetBtn}>
            <Text style={styles.resetBtnText}>Shuffle</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.statusRow}>
          <Badge label={`MOVES: ${moves}`} variant="primary" />
        </View>

        {/* 3x3 Sliding Puzzle */}
        <GlassCard style={styles.boardCard} variant="glow">
          <View style={styles.grid}>
            {board.map((val, idx) => (
              <TouchableOpacity
                key={idx}
                activeOpacity={val === 0 ? 1 : 0.75}
                onPress={() => handleTilePress(idx)}
                style={[styles.tile, val === 0 && styles.tileEmpty]}
              >
                {val !== 0 && (
                  <View style={styles.tileContent}>
                    <Text style={styles.tileEmoji}>{EMOJI_MAP[val]}</Text>
                    <Text style={styles.tileNum}>{val}</Text>
                  </View>
                )}
              </TouchableOpacity>
            ))}
          </View>
        </GlassCard>

        {isSolved && (
          <GlassCard style={styles.winCard} variant="glow">
            <Text style={{ fontSize: 36 }}>🎉🧩</Text>
            <Text style={[typography.h3, { color: colors.light.success, marginTop: 4 }]}>
              Puzzle Solved Together!
            </Text>
            <Text style={[typography.caption, { color: colors.light.textSecondary }]}>
              Reassembled in {moves} moves!
            </Text>
            <Button title="Play Again" onPress={shuffle} style={{ marginTop: spacing.md }} />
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
    marginBottom: spacing.sm,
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
  resetBtn: {
    padding: spacing.xs,
  },
  resetBtnText: {
    color: colors.light.primaryDark,
    fontSize: 14,
    fontWeight: '700',
  },
  statusRow: {
    marginBottom: spacing.md,
  },
  boardCard: {
    width: 320,
    height: 320,
    padding: 8,
    backgroundColor: '#7956C8',
  },
  grid: {
    width: '100%',
    height: '100%',
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  tile: {
    width: 96,
    height: 96,
    borderRadius: borderRadius.md,
    backgroundColor: '#FFF0F5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  tileEmpty: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  tileContent: {
    alignItems: 'center',
  },
  tileEmoji: {
    fontSize: 32,
  },
  tileNum: {
    fontSize: 10,
    color: colors.light.textSecondary,
    fontWeight: '700',
    marginTop: 2,
  },
  winCard: {
    marginTop: spacing.lg,
    padding: spacing.lg,
    alignItems: 'center',
    width: 320,
  },
});
