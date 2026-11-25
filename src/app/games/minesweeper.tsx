import React, { useState, useEffect } from 'react';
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

const GRID_SIZE = 8;
const MINES_COUNT = 8;

interface Cell {
  hasMine: boolean;
  revealed: boolean;
  flagged: boolean;
  neighborMines: number;
}

export default function MinesweeperScreen() {
  const router = useRouter();
  const [grid, setGrid] = useState<Cell[][]>([]);
  const [gameOver, setGameOver] = useState(false);
  const [won, setWon] = useState(false);

  const initBoard = () => {
    // Generate empty grid
    let newGrid: Cell[][] = Array(GRID_SIZE).fill(null).map(() =>
      Array(GRID_SIZE).fill(null).map(() => ({
        hasMine: false,
        revealed: false,
        flagged: false,
        neighborMines: 0,
      }))
    );

    // Place mines
    let placed = 0;
    while (placed < MINES_COUNT) {
      const r = Math.floor(Math.random() * GRID_SIZE);
      const c = Math.floor(Math.random() * GRID_SIZE);
      if (!newGrid[r][c].hasMine) {
        newGrid[r][c].hasMine = true;
        placed++;
      }
    }

    // Calculate neighbors
    for (let r = 0; r < GRID_SIZE; r++) {
      for (let c = 0; c < GRID_SIZE; c++) {
        if (!newGrid[r][c].hasMine) {
          let count = 0;
          for (let dr = -1; dr <= 1; dr++) {
            for (let dc = -1; dc <= 1; dc++) {
              const nr = r + dr;
              const nc = c + dc;
              if (nr >= 0 && nr < GRID_SIZE && nc >= 0 && nc < GRID_SIZE && newGrid[nr][nc].hasMine) {
                count++;
              }
            }
          }
          newGrid[r][c].neighborMines = count;
        }
      }
    }

    setGrid(newGrid);
    setGameOver(false);
    setWon(false);
  };

  useEffect(() => {
    initBoard();
  }, []);

  const revealCell = (r: number, c: number) => {
    if (gameOver || won || grid[r][c].revealed || grid[r][c].flagged) return;
    try { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); } catch {}

    const newGrid = grid.map(row => row.map(cell => ({ ...cell })));

    if (newGrid[r][c].hasMine) {
      // Hit mine!
      try { Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error); } catch {}
      setGameOver(true);
      // reveal all mines
      newGrid.forEach(row => row.forEach(cell => {
        if (cell.hasMine) cell.revealed = true;
      }));
      setGrid(newGrid);
      return;
    }

    // Flood fill empty neighbors
    const revealEmpty = (row: number, col: number) => {
      if (row < 0 || row >= GRID_SIZE || col < 0 || col >= GRID_SIZE) return;
      if (newGrid[row][col].revealed || newGrid[row][col].hasMine) return;

      newGrid[row][col].revealed = true;

      if (newGrid[row][col].neighborMines === 0) {
        for (let dr = -1; dr <= 1; dr++) {
          for (let dc = -1; dc <= 1; dc++) {
            revealEmpty(row + dr, col + dc);
          }
        }
      }
    };

    revealEmpty(r, c);
    setGrid(newGrid);

    // Check win condition
    let unrevealedSafe = 0;
    newGrid.forEach(row => row.forEach(cell => {
      if (!cell.hasMine && !cell.revealed) unrevealedSafe++;
    }));
    if (unrevealedSafe === 0) {
      setWon(true);
      try { Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success); } catch {}
    }
  };

  return (
    <GradientContainer variant="light">
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.topBar}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <Text style={styles.backBtnText}>‹ Back</Text>
          </TouchableOpacity>
          <Text style={[typography.h3, styles.title]}>Heart Sweeper</Text>
          <TouchableOpacity onPress={initBoard} style={styles.resetBtn}>
            <Text style={styles.resetBtnText}>New Grid</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.statusRow}>
          <Badge
            label={gameOver ? '💥 BOOM! TRY AGAIN' : won ? '🏆 CLEARED WITH LOVE!' : `MINES: ${MINES_COUNT}`}
            variant={gameOver ? 'primary' : won ? 'success' : 'lavender'}
          />
        </View>

        {/* 8x8 Minesweeper Grid */}
        <GlassCard style={styles.boardCard} variant="glow">
          <View style={styles.grid}>
            {grid.map((row, r) => (
              <View key={r} style={styles.row}>
                {row.map((cell, c) => (
                  <TouchableOpacity
                    key={c}
                    activeOpacity={0.7}
                    onPress={() => revealCell(r, c)}
                    style={[
                      styles.cell,
                      cell.revealed ? styles.cellRevealed : styles.cellHidden,
                    ]}
                  >
                    <Text style={styles.cellText}>
                      {cell.revealed
                        ? (cell.hasMine ? '💣' : (cell.neighborMines > 0 ? cell.neighborMines : ''))
                        : ''}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            ))}
          </View>
        </GlassCard>

        {(gameOver || won) && (
          <Button
            title="Play Another Round"
            onPress={initBoard}
            style={{ marginTop: spacing.lg, width: '100%', maxWidth: 260 }}
          />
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
    width: 328,
    height: 328,
    padding: 4,
    backgroundColor: '#7956C8',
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
    margin: 1.5,
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cellHidden: {
    backgroundColor: '#FFD5E5',
  },
  cellRevealed: {
    backgroundColor: '#FFF0F5',
  },
  cellText: {
    fontSize: 14,
    fontWeight: '800',
    color: colors.light.primaryDark,
  },
});
