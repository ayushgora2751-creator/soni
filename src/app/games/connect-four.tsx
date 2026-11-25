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

const ROWS = 6;
const COLS = 7;
type Disc = 'P1' | 'P2' | null;

export default function ConnectFourScreen() {
  const router = useRouter();
  const [board, setBoard] = useState<Disc[][]>(
    Array(ROWS).fill(null).map(() => Array(COLS).fill(null))
  );
  const [isP1Turn, setIsP1Turn] = useState(true); // P1 = Pink Heart, P2 = Purple Star
  const [winner, setWinner] = useState<string | null>(null);

  const checkWin = (b: Disc[][], r: number, c: number, p: Disc) => {
    // horizontal, vertical, two diagonals
    const directions = [
      [0, 1],
      [1, 0],
      [1, 1],
      [1, -1],
    ];

    for (let [dr, dc] of directions) {
      let count = 1;

      // positive dir
      let nr = r + dr;
      let nc = c + dc;
      while (nr >= 0 && nr < ROWS && nc >= 0 && nc < COLS && b[nr][nc] === p) {
        count++;
        nr += dr;
        nc += dc;
      }

      // negative dir
      nr = r - dr;
      nc = c - dc;
      while (nr >= 0 && nr < ROWS && nc >= 0 && nc < COLS && b[nr][nc] === p) {
        count++;
        nr -= dr;
        nc -= dc;
      }

      if (count >= 4) return true;
    }
    return false;
  };

  const dropDisc = (col: number) => {
    if (winner) return;

    // find lowest empty row in col
    let rowToDrop = -1;
    for (let r = ROWS - 1; r >= 0; r--) {
      if (!board[r][col]) {
        rowToDrop = r;
        break;
      }
    }

    if (rowToDrop === -1) return; // column full

    try { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); } catch {}

    const newBoard = board.map(r => [...r]);
    const currentDisc: Disc = isP1Turn ? 'P1' : 'P2';
    newBoard[rowToDrop][col] = currentDisc;
    setBoard(newBoard);

    if (checkWin(newBoard, rowToDrop, col, currentDisc)) {
      setWinner(isP1Turn ? 'You (Pink)' : 'Partner (Purple)');
      try { Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success); } catch {}
    } else {
      setIsP1Turn(!isP1Turn);
    }
  };

  const resetGame = () => {
    setBoard(Array(ROWS).fill(null).map(() => Array(COLS).fill(null)));
    setIsP1Turn(true);
    setWinner(null);
  };

  return (
    <GradientContainer variant="light">
      <View style={styles.container}>
        <View style={styles.topBar}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <Text style={styles.backBtnText}>‹ Back</Text>
          </TouchableOpacity>
          <Text style={[typography.h3, styles.title]}>Connect 4</Text>
          <TouchableOpacity onPress={resetGame} style={styles.resetBtn}>
            <Text style={styles.resetBtnText}>Restart</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.statusBox}>
          {winner ? (
            <Badge label={`🎉 ${winner} CONNECTED 4! 🏆`} variant="primary" />
          ) : (
            <Badge
              label={isP1Turn ? "YOUR TURN (PINK 💕)" : "PARTNER'S TURN (PURPLE 💜)"}
              variant={isP1Turn ? 'primary' : 'lavender'}
            />
          )}
        </View>

        {/* Connect 4 Board */}
        <GlassCard style={styles.boardCard} variant="glow">
          <View style={styles.boardGrid}>
            {board.map((row, rIdx) => (
              <View key={rIdx} style={styles.row}>
                {row.map((cell, cIdx) => (
                  <TouchableOpacity
                    key={cIdx}
                    activeOpacity={0.8}
                    onPress={() => dropDisc(cIdx)}
                    style={styles.cellSlot}
                  >
                    <View
                      style={[
                        styles.disc,
                        cell === 'P1' && styles.discPink,
                        cell === 'P2' && styles.discPurple,
                      ]}
                    >
                      {cell === 'P1' && <Text style={styles.discText}>💕</Text>}
                      {cell === 'P2' && <Text style={styles.discText}>💜</Text>}
                    </View>
                  </TouchableOpacity>
                ))}
              </View>
            ))}
          </View>
        </GlassCard>

        <Text style={[typography.caption, styles.helperText]}>
          Tap any column to drop your love token! Connect 4 in a row to win.
        </Text>

        {winner && (
          <Button
            title="Play Another Match"
            onPress={resetGame}
            style={{ marginTop: spacing.md, width: '100%', maxWidth: 300, alignSelf: 'center' }}
          />
        )}
      </View>
    </GradientContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: spacing.md,
    paddingTop: spacing.md,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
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
  statusBox: {
    alignItems: 'center',
    marginVertical: spacing.sm,
  },
  boardCard: {
    backgroundColor: '#7956C8',
    padding: spacing.sm,
    borderRadius: borderRadius.xl,
    alignSelf: 'center',
    maxWidth: 360,
    width: '100%',
  },
  boardGrid: {
    width: '100%',
    gap: 4,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  cellSlot: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  disc: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
  },
  discPink: {
    backgroundColor: '#FF75A9',
  },
  discPurple: {
    backgroundColor: '#B69CFF',
  },
  discText: {
    fontSize: 18,
  },
  helperText: {
    color: colors.light.textSecondary,
    textAlign: 'center',
    marginTop: spacing.md,
  },
});
