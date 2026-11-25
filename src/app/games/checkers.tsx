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
import { spacing, borderRadius } from '../../theme/spacing';

type PieceType = 'R' | 'B' | 'RK' | 'BK' | null; // Red (You) vs Black (Partner)

const INITIAL_CHECKERS: PieceType[][] = [
  [null, 'B', null, 'B', null, 'B', null, 'B'],
  ['B', null, 'B', null, 'B', null, 'B', null],
  [null, 'B', null, 'B', null, 'B', null, 'B'],
  Array(8).fill(null),
  Array(8).fill(null),
  ['R', null, 'R', null, 'R', null, 'R', null],
  [null, 'R', null, 'R', null, 'R', null, 'R'],
  ['R', null, 'R', null, 'R', null, 'R', null],
];

export default function CheckersScreen() {
  const router = useRouter();
  const [board, setBoard] = useState<PieceType[][]>(INITIAL_CHECKERS);
  const [isRedTurn, setIsRedTurn] = useState(true);
  const [selectedCoord, setSelectedCoord] = useState<[number, number] | null>(null);

  const isRed = (p: PieceType) => p === 'R' || p === 'RK';
  const isBlack = (p: PieceType) => p === 'B' || p === 'BK';

  const handleTilePress = (r: number, c: number) => {
    const piece = board[r][c];

    if (!selectedCoord) {
      if (!piece) return;
      if ((isRedTurn && isRed(piece)) || (!isRedTurn && isBlack(piece))) {
        try { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); } catch {}
        setSelectedCoord([r, c]);
      }
      return;
    }

    const [fromR, fromC] = selectedCoord;
    if (fromR === r && fromC === c) {
      setSelectedCoord(null);
      return;
    }

    // Move logic (simple diagonal step or jump)
    const rowDiff = r - fromR;
    const colDiff = Math.abs(c - fromC);

    if (colDiff === 1 && Math.abs(rowDiff) === 1) {
      // Single step
      const newBoard = board.map(row => [...row]);
      newBoard[r][c] = newBoard[fromR][fromC];
      newBoard[fromR][fromC] = null;
      setBoard(newBoard);
      setSelectedCoord(null);
      setIsRedTurn(!isRedTurn);
      try { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium); } catch {}
    } else if (colDiff === 2 && Math.abs(rowDiff) === 2) {
      // Jump capture
      const midR = fromR + rowDiff / 2;
      const midC = fromC + (c - fromC) / 2;
      const midPiece = board[midR][midC];

      if (midPiece) {
        const newBoard = board.map(row => [...row]);
        newBoard[r][c] = newBoard[fromR][fromC];
        newBoard[fromR][fromC] = null;
        newBoard[midR][midC] = null; // capture
        setBoard(newBoard);
        setSelectedCoord(null);
        setIsRedTurn(!isRedTurn);
        try { Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success); } catch {}
      }
    }
  };

  const resetGame = () => {
    setBoard(INITIAL_CHECKERS);
    setIsRedTurn(true);
    setSelectedCoord(null);
  };

  return (
    <GradientContainer variant="light">
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.topBar}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <Text style={styles.backBtnText}>‹ Back</Text>
          </TouchableOpacity>
          <Text style={[typography.h3, styles.title]}>Couple Checkers</Text>
          <TouchableOpacity onPress={resetGame} style={styles.resetBtn}>
            <Text style={styles.resetBtnText}>Reset</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.turnRow}>
          <Badge
            label={isRedTurn ? "RED'S TURN (YOU 🔴)" : "PURPLE'S TURN (PARTNER 🟣)"}
            variant={isRedTurn ? 'primary' : 'lavender'}
          />
        </View>

        {/* 8x8 Board */}
        <GlassCard style={styles.boardCard} variant="glow">
          <View style={styles.grid}>
            {board.map((row, rIdx) => (
              <View key={rIdx} style={styles.row}>
                {row.map((cell, cIdx) => {
                  const isDarkSquare = (rIdx + cIdx) % 2 === 1;
                  const isSelected = selectedCoord && selectedCoord[0] === rIdx && selectedCoord[1] === cIdx;

                  return (
                    <TouchableOpacity
                      key={cIdx}
                      activeOpacity={0.8}
                      onPress={() => isDarkSquare && handleTilePress(rIdx, cIdx)}
                      style={[
                        styles.square,
                        isDarkSquare ? styles.sqDark : styles.sqLight,
                        isSelected && styles.sqSelected,
                      ]}
                    >
                      {cell && (
                        <View style={[styles.disc, isRed(cell) ? styles.discRed : styles.discBlack]}>
                          <Text style={styles.discEmoji}>{isRed(cell) ? '💖' : '💜'}</Text>
                        </View>
                      )}
                    </TouchableOpacity>
                  );
                })}
              </View>
            ))}
          </View>
        </GlassCard>

        <Text style={[typography.caption, styles.helper]}>
          Move diagonally. Hop over your partner's pieces to capture them!
        </Text>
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
  turnRow: {
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  boardCard: {
    width: 336,
    height: 336,
    padding: 0,
    overflow: 'hidden',
  },
  grid: {
    width: '100%',
    height: '100%',
  },
  row: {
    flexDirection: 'row',
    height: '12.5%',
  },
  square: {
    width: '12.5%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sqLight: {
    backgroundColor: '#FFF2F8',
  },
  sqDark: {
    backgroundColor: '#8965D6',
  },
  sqSelected: {
    backgroundColor: colors.light.accent,
  },
  disc: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  discRed: {
    backgroundColor: '#FF75A9',
  },
  discBlack: {
    backgroundColor: '#351F5E',
  },
  discEmoji: {
    fontSize: 14,
  },
  helper: {
    color: colors.light.textSecondary,
    textAlign: 'center',
    marginTop: spacing.md,
  },
});
