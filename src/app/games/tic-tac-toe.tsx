import React, { useState } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { GradientContainer } from '../../components/common/GradientContainer';
import { GlassCard } from '../../components/common/GlassCard';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing, borderRadius } from '../../theme/spacing';

type CellValue = '💖' | '✨' | null;

export default function TicTacToeScreen() {
  const router = useRouter();
  const [board, setBoard] = useState<CellValue[]>(Array(9).fill(null));
  const [isXTurn, setIsXTurn] = useState(true); // 💖 = You (X), ✨ = Partner (O)
  const [winner, setWinner] = useState<string | null>(null);
  const [scores, setScores] = useState({ you: 0, partner: 0, ties: 0 });

  const checkWinner = (squares: CellValue[]) => {
    const lines = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ];
    for (let i = 0; i < lines.length; i++) {
      const [a, b, c] = lines[i];
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return squares[a];
      }
    }
    if (squares.every(s => s !== null)) return 'Tie';
    return null;
  };

  const handleCellPress = (index: number) => {
    if (board[index] || winner) return;
    try { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); } catch {}

    const newBoard = [...board];
    const currentSymbol = isXTurn ? '💖' : '✨';
    newBoard[index] = currentSymbol;
    setBoard(newBoard);

    const winResult = checkWinner(newBoard);
    if (winResult) {
      setWinner(winResult);
      try { Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success); } catch {}
      if (winResult === '💖') setScores(s => ({ ...s, you: s.you + 1 }));
      else if (winResult === '✨') setScores(s => ({ ...s, partner: s.partner + 1 }));
      else setScores(s => ({ ...s, ties: s.ties + 1 }));
    } else {
      setIsXTurn(!isXTurn);
    }
  };

  const resetRound = () => {
    setBoard(Array(9).fill(null));
    setIsXTurn(true);
    setWinner(null);
  };

  return (
    <GradientContainer variant="light">
      <View style={styles.container}>
        <View style={styles.topBar}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <Text style={styles.backBtnText}>‹ Back</Text>
          </TouchableOpacity>
          <Text style={[typography.h3, styles.title]}>Tic Tac Toe</Text>
          <TouchableOpacity onPress={resetRound} style={styles.resetBtn}>
            <Text style={styles.resetBtnText}>New Round</Text>
          </TouchableOpacity>
        </View>

        {/* Score Board */}
        <View style={styles.scoreBoard}>
          <View style={styles.scorePill}>
            <Text style={styles.scoreLabel}>You (💖)</Text>
            <Text style={styles.scoreNum}>{scores.you}</Text>
          </View>
          <View style={styles.scorePill}>
            <Text style={styles.scoreLabel}>Ties</Text>
            <Text style={styles.scoreNum}>{scores.ties}</Text>
          </View>
          <View style={styles.scorePill}>
            <Text style={styles.scoreLabel}>Partner (✨)</Text>
            <Text style={styles.scoreNum}>{scores.partner}</Text>
          </View>
        </View>

        {/* Turn Indicator */}
        <View style={styles.turnIndicator}>
          {winner ? (
            <Badge
              label={winner === 'Tie' ? "IT'S A TIE! 🤝" : `${winner} WINS THE ROUND! 🏆`}
              variant="primary"
            />
          ) : (
            <Badge
              label={isXTurn ? "YOUR TURN (💖)" : "PARTNER'S TURN (✨)"}
              variant={isXTurn ? 'primary' : 'lavender'}
            />
          )}
        </View>

        {/* 3x3 Grid */}
        <GlassCard style={styles.boardCard} variant="glow">
          <View style={styles.grid}>
            {board.map((cell, idx) => (
              <TouchableOpacity
                key={idx}
                activeOpacity={0.75}
                onPress={() => handleCellPress(idx)}
                style={[
                  styles.cell,
                  idx % 3 !== 2 && styles.cellRightBorder,
                  idx < 6 && styles.cellBottomBorder,
                ]}
              >
                <Text style={styles.cellText}>{cell}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </GlassCard>

        {winner && (
          <Button
            title="Play Another Round 💕"
            onPress={resetRound}
            style={{ marginTop: spacing.xl, width: '100%', maxWidth: 320, alignSelf: 'center' }}
          />
        )}
      </View>
    </GradientContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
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
  resetBtn: {
    padding: spacing.xs,
  },
  resetBtnText: {
    color: colors.light.primaryDark,
    fontSize: 14,
    fontWeight: '700',
  },
  scoreBoard: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: spacing.md,
    marginBottom: spacing.md,
  },
  scorePill: {
    backgroundColor: colors.light.surfaceSecondary,
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: borderRadius.round,
    alignItems: 'center',
  },
  scoreLabel: {
    fontSize: 11,
    color: colors.light.textSecondary,
    fontWeight: '600',
  },
  scoreNum: {
    fontSize: 16,
    color: colors.light.primaryDark,
    fontWeight: '800',
  },
  turnIndicator: {
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  boardCard: {
    width: 320,
    height: 320,
    alignSelf: 'center',
    padding: 0,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
  },
  grid: {
    width: '100%',
    height: '100%',
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  cell: {
    width: '33.33%',
    height: '33.33%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cellRightBorder: {
    borderRightWidth: 2,
    borderRightColor: colors.light.border,
  },
  cellBottomBorder: {
    borderBottomWidth: 2,
    borderBottomColor: colors.light.border,
  },
  cellText: {
    fontSize: 44,
  },
});
