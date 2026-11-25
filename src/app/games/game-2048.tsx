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

export default function Game2048Screen() {
  const router = useRouter();
  const [board, setBoard] = useState<number[][]>([
    [0, 2, 0, 0],
    [0, 0, 2, 0],
    [0, 0, 0, 0],
    [0, 0, 0, 0],
  ]);
  const [score, setScore] = useState(0);

  const spawnTile = (b: number[][]) => {
    const empty: [number, number][] = [];
    b.forEach((row, r) => {
      row.forEach((val, c) => {
        if (val === 0) empty.push([r, c]);
      });
    });
    if (empty.length > 0) {
      const [r, c] = empty[Math.floor(Math.random() * empty.length)];
      b[r][c] = Math.random() > 0.1 ? 2 : 4;
    }
  };

  const slideRow = (row: number[]): { newRow: number[]; gained: number } => {
    let nonZero = row.filter(val => val !== 0);
    let gained = 0;
    for (let i = 0; i < nonZero.length - 1; i++) {
      if (nonZero[i] === nonZero[i + 1]) {
        nonZero[i] *= 2;
        gained += nonZero[i];
        nonZero.splice(i + 1, 1);
      }
    }
    while (nonZero.length < 4) {
      nonZero.push(0);
    }
    return { newRow: nonZero, gained };
  };

  const move = (dir: 'UP' | 'DOWN' | 'LEFT' | 'RIGHT') => {
    try { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); } catch {}
    let gainedScore = 0;
    const newBoard = board.map(r => [...r]);

    if (dir === 'LEFT') {
      for (let r = 0; r < 4; r++) {
        const { newRow, gained } = slideRow(newBoard[r]);
        newBoard[r] = newRow;
        gainedScore += gained;
      }
    } else if (dir === 'RIGHT') {
      for (let r = 0; r < 4; r++) {
        const { newRow, gained } = slideRow(newBoard[r].reverse());
        newBoard[r] = newRow.reverse();
        gainedScore += gained;
      }
    } else if (dir === 'UP') {
      for (let c = 0; c < 4; c++) {
        const col = [newBoard[0][c], newBoard[1][c], newBoard[2][c], newBoard[3][c]];
        const { newRow, gained } = slideRow(col);
        gainedScore += gained;
        for (let r = 0; r < 4; r++) newBoard[r][c] = newRow[r];
      }
    } else if (dir === 'DOWN') {
      for (let c = 0; c < 4; c++) {
        const col = [newBoard[3][c], newBoard[2][c], newBoard[1][c], newBoard[0][c]];
        const { newRow, gained } = slideRow(col);
        gainedScore += gained;
        const rev = newRow.reverse();
        for (let r = 0; r < 4; r++) newBoard[r][c] = rev[r];
      }
    }

    spawnTile(newBoard);
    setBoard(newBoard);
    setScore(s => s + gainedScore);
  };

  const resetGame = () => {
    const b = [
      [0, 2, 0, 0],
      [0, 0, 2, 0],
      [0, 0, 0, 0],
      [0, 0, 0, 0],
    ];
    setBoard(b);
    setScore(0);
  };

  const getTileColor = (val: number) => {
    switch (val) {
      case 2: return '#FFD5E5';
      case 4: return '#FFB5D0';
      case 8: return '#FF8AB6';
      case 16: return '#FF75A9';
      case 32: return '#E94D91';
      case 64: return '#D8387F';
      case 128: return '#B69CFF';
      case 256: return '#9A7BF2';
      case 512: return '#7956C8';
      case 1024: return '#5E38AD';
      case 2048: return '#FFD700';
      default: return 'rgba(255, 255, 255, 0.4)';
    }
  };

  return (
    <GradientContainer variant="light">
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.topBar}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <Text style={styles.backBtnText}>‹ Back</Text>
          </TouchableOpacity>
          <Text style={[typography.h3, styles.title]}>2048 Romance</Text>
          <TouchableOpacity onPress={resetGame} style={styles.resetBtn}>
            <Text style={styles.resetBtnText}>Restart</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.scoreRow}>
          <Badge label={`SCORE: ${score}`} variant="primary" />
        </View>

        {/* 4x4 2048 Grid */}
        <GlassCard style={styles.boardCard} variant="glow">
          <View style={styles.grid}>
            {board.map((row, r) => (
              <View key={r} style={styles.row}>
                {row.map((val, c) => (
                  <View
                    key={c}
                    style={[
                      styles.tile,
                      { backgroundColor: getTileColor(val) },
                    ]}
                  >
                    <Text style={[styles.tileText, val > 64 && { color: '#FFFFFF' }]}>
                      {val > 0 ? val : ''}
                    </Text>
                  </View>
                ))}
              </View>
            ))}
          </View>
        </GlassCard>

        {/* Directional Controls */}
        <View style={styles.controls}>
          <TouchableOpacity style={styles.ctrlBtn} onPress={() => move('UP')}>
            <Text style={styles.ctrlText}>▲</Text>
          </TouchableOpacity>
          <View style={styles.ctrlRow}>
            <TouchableOpacity style={styles.ctrlBtn} onPress={() => move('LEFT')}>
              <Text style={styles.ctrlText}>◀</Text>
            </TouchableOpacity>
            <View style={{ width: 44 }} />
            <TouchableOpacity style={styles.ctrlBtn} onPress={() => move('RIGHT')}>
              <Text style={styles.ctrlText}>▶</Text>
            </TouchableOpacity>
          </View>
          <TouchableOpacity style={styles.ctrlBtn} onPress={() => move('DOWN')}>
            <Text style={styles.ctrlText}>▼</Text>
          </TouchableOpacity>
        </View>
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
  scoreRow: {
    marginBottom: spacing.md,
  },
  boardCard: {
    width: 320,
    height: 320,
    backgroundColor: '#7956C8',
    padding: 8,
    borderRadius: borderRadius.lg,
  },
  grid: {
    width: '100%',
    height: '100%',
    gap: 8,
  },
  row: {
    flexDirection: 'row',
    flex: 1,
    gap: 8,
  },
  tile: {
    flex: 1,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tileText: {
    fontSize: 22,
    fontWeight: '800',
    color: colors.light.text,
  },
  controls: {
    alignItems: 'center',
    marginTop: spacing.lg,
  },
  ctrlRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginVertical: 4,
  },
  ctrlBtn: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: colors.light.surfaceSecondary,
    borderWidth: 1.5,
    borderColor: colors.light.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ctrlText: {
    fontSize: 18,
    color: colors.light.primaryDark,
    fontWeight: '800',
  },
});
