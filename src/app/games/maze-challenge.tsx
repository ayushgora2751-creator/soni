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

// 6x6 Maze (0 = path, 1 = wall)
const MAZE = [
  [0, 1, 0, 0, 0, 0],
  [0, 1, 0, 1, 1, 0],
  [0, 0, 0, 1, 0, 0],
  [1, 1, 0, 0, 0, 1],
  [0, 0, 0, 1, 0, 0],
  [0, 1, 0, 0, 1, 0],
];

export default function MazeChallengeScreen() {
  const router = useRouter();
  const [playerR, setPlayerR] = useState(0);
  const [playerC, setPlayerC] = useState(0);
  const targetR = 5;
  const targetC = 5;

  const isWon = playerR === targetR && playerC === targetC;

  const move = (dr: number, dc: number) => {
    if (isWon) return;
    const nr = playerR + dr;
    const nc = playerC + dc;

    if (nr >= 0 && nr < 6 && nc >= 0 && nc < 6 && MAZE[nr][nc] === 0) {
      try { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); } catch {}
      setPlayerR(nr);
      setPlayerC(nc);

      if (nr === targetR && nc === targetC) {
        try { Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success); } catch {}
      }
    }
  };

  const resetMaze = () => {
    setPlayerR(0);
    setPlayerC(0);
  };

  return (
    <GradientContainer variant="light">
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.topBar}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <Text style={styles.backBtnText}>‹ Back</Text>
          </TouchableOpacity>
          <Text style={[typography.h3, styles.title]}>Love Labyrinth</Text>
          <TouchableOpacity onPress={resetMaze} style={styles.resetBtn}>
            <Text style={styles.resetBtnText}>Restart</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.statusRow}>
          <Badge
            label={isWon ? "HEARTS REUNITED! 🏆" : "GUIDE YOUR HEART TO PARTNER 💕"}
            variant={isWon ? "success" : "primary"}
          />
        </View>

        {/* 6x6 Maze Grid */}
        <GlassCard style={styles.mazeCard} variant="glow">
          <View style={styles.grid}>
            {MAZE.map((row, r) => (
              <View key={r} style={styles.row}>
                {row.map((cell, c) => {
                  const isPlayer = playerR === r && playerC === c;
                  const isTarget = targetR === r && targetC === c;

                  return (
                    <View
                      key={c}
                      style={[
                        styles.cell,
                        cell === 1 ? styles.cellWall : styles.cellPath,
                      ]}
                    >
                      {isPlayer && <Text style={styles.cellEmoji}>👸</Text>}
                      {isTarget && !isPlayer && <Text style={styles.cellEmoji}>🤴</Text>}
                    </View>
                  );
                })}
              </View>
            ))}
          </View>
        </GlassCard>

        {/* D-Pad Controls */}
        <View style={styles.controls}>
          <TouchableOpacity style={styles.ctrlBtn} onPress={() => move(-1, 0)}>
            <Text style={styles.ctrlText}>▲</Text>
          </TouchableOpacity>
          <View style={styles.ctrlRow}>
            <TouchableOpacity style={styles.ctrlBtn} onPress={() => move(0, -1)}>
              <Text style={styles.ctrlText}>◀</Text>
            </TouchableOpacity>
            <View style={{ width: 44 }} />
            <TouchableOpacity style={styles.ctrlBtn} onPress={() => move(0, 1)}>
              <Text style={styles.ctrlText}>▶</Text>
            </TouchableOpacity>
          </View>
          <TouchableOpacity style={styles.ctrlBtn} onPress={() => move(1, 0)}>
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
  statusRow: {
    marginBottom: spacing.md,
  },
  mazeCard: {
    width: 320,
    height: 320,
    padding: 6,
    backgroundColor: '#7956C8',
  },
  grid: {
    width: '100%',
    height: '100%',
    gap: 4,
  },
  row: {
    flexDirection: 'row',
    flex: 1,
    gap: 4,
  },
  cell: {
    flex: 1,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cellWall: {
    backgroundColor: '#351F5E',
  },
  cellPath: {
    backgroundColor: '#FFF2F8',
  },
  cellEmoji: {
    fontSize: 22,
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
    width: 48,
    height: 48,
    borderRadius: 24,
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
