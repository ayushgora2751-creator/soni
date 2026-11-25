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

type Piece = string | null;

// Initial 8x8 Chess Setup
const INITIAL_BOARD: Piece[][] = [
  ['♜', '♞', '♝', '♛', '♚', '♝', '♞', '♜'],
  ['♟', '♟', '♟', '♟', '♟', '♟', '♟', '♟'],
  Array(8).fill(null),
  Array(8).fill(null),
  Array(8).fill(null),
  Array(8).fill(null),
  ['♙', '♙', '♙', '♙', '♙', '♙', '♙', '♙'],
  ['♖', '♘', '♗', '♕', '♔', '♗', '♘', '♖'],
];

export default function ChessScreen() {
  const router = useRouter();
  const [board, setBoard] = useState<Piece[][]>(INITIAL_BOARD);
  const [isWhiteTurn, setIsWhiteTurn] = useState(true); // White (You) vs Black (Partner)
  const [selectedCoord, setSelectedCoord] = useState<[number, number] | null>(null);

  const isWhitePiece = (p: Piece) => p && ['♙', '♖', '♘', '♗', '♕', '♔'].includes(p);
  const isBlackPiece = (p: Piece) => p && ['♟', '♜', '♞', '♝', '♛', '♚'].includes(p);

  const handleTilePress = (r: number, c: number) => {
    const piece = board[r][c];

    if (!selectedCoord) {
      if (!piece) return;
      // Check turn
      if ((isWhiteTurn && isWhitePiece(piece)) || (!isWhiteTurn && isBlackPiece(piece))) {
        try { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); } catch {}
        setSelectedCoord([r, c]);
      }
      return;
    }

    const [fromR, fromC] = selectedCoord;

    // Tap same piece to deselect
    if (fromR === r && fromC === c) {
      setSelectedCoord(null);
      return;
    }

    // Move piece to destination
    try { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium); } catch {}
    const newBoard = board.map(row => [...row]);
    const movingPiece = newBoard[fromR][fromC];
    newBoard[fromR][fromC] = null;
    newBoard[r][c] = movingPiece;

    setBoard(newBoard);
    setSelectedCoord(null);
    setIsWhiteTurn(!isWhiteTurn);
  };

  const resetBoard = () => {
    setBoard(INITIAL_BOARD);
    setIsWhiteTurn(true);
    setSelectedCoord(null);
  };

  return (
    <GradientContainer variant="light">
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.topBar}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <Text style={styles.backBtnText}>‹ Back</Text>
          </TouchableOpacity>
          <Text style={[typography.h3, styles.title]}>Couple Chess</Text>
          <TouchableOpacity onPress={resetBoard} style={styles.resetBtn}>
            <Text style={styles.resetBtnText}>Reset</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.turnRow}>
          <Badge
            label={isWhiteTurn ? "WHITE'S TURN (YOU ♔)" : "BLACK'S TURN (PARTNER ♚)"}
            variant={isWhiteTurn ? 'primary' : 'lavender'}
          />
        </View>

        {/* 8x8 Chess Board */}
        <GlassCard style={styles.boardCard} variant="glow">
          <View style={styles.grid}>
            {board.map((row, rIdx) => (
              <View key={rIdx} style={styles.row}>
                {row.map((cell, cIdx) => {
                  const isLight = (rIdx + cIdx) % 2 === 0;
                  const isSelected = selectedCoord && selectedCoord[0] === rIdx && selectedCoord[1] === cIdx;

                  return (
                    <TouchableOpacity
                      key={cIdx}
                      activeOpacity={0.8}
                      onPress={() => handleTilePress(rIdx, cIdx)}
                      style={[
                        styles.square,
                        isLight ? styles.sqLight : styles.sqDark,
                        isSelected && styles.sqSelected,
                      ]}
                    >
                      <Text style={[styles.pieceText, isWhitePiece(cell) ? styles.whitePiece : styles.blackPiece]}>
                        {cell}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            ))}
          </View>
        </GlassCard>

        <Text style={[typography.caption, styles.helper]}>
          Tap any of your pieces to select, then tap target square to move or capture.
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
    width: 340,
    height: 340,
    padding: 0,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: '#7956C8',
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
    backgroundColor: '#FFF5FA',
  },
  sqDark: {
    backgroundColor: '#D1BDE8',
  },
  sqSelected: {
    backgroundColor: colors.light.accent,
    borderWidth: 1.5,
    borderColor: colors.light.primary,
  },
  pieceText: {
    fontSize: 26,
  },
  whitePiece: {
    color: '#FF4785',
  },
  blackPiece: {
    color: '#2D1B4E',
  },
  helper: {
    color: colors.light.textSecondary,
    textAlign: 'center',
    marginTop: spacing.md,
  },
});
