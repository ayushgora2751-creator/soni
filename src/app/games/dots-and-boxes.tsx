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

const GRID_SIZE = 4; // 4x4 dots = 3x3 boxes

export default function DotsAndBoxesScreen() {
  const router = useRouter();
  const [hLines, setHLines] = useState<Record<string, boolean>>({}); // "r-c"
  const [vLines, setVLines] = useState<Record<string, boolean>>({}); // "r-c"
  const [boxes, setBoxes] = useState<Record<string, 'P1' | 'P2'>>({});
  const [isP1Turn, setIsP1Turn] = useState(true);
  const [p1Score, setP1Score] = useState(0);
  const [p2Score, setP2Score] = useState(0);

  const toggleHLine = (r: number, c: number) => {
    const key = `${r}-${c}`;
    if (hLines[key]) return;
    try { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); } catch {}

    const newHLines = { ...hLines, [key]: true };
    setHLines(newHLines);
    checkBoxes(newHLines, vLines);
  };

  const toggleVLine = (r: number, c: number) => {
    const key = `${r}-${c}`;
    if (vLines[key]) return;
    try { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); } catch {}

    const newVLines = { ...vLines, [key]: true };
    setVLines(newVLines);
    checkBoxes(hLines, newVLines);
  };

  const checkBoxes = (h: Record<string, boolean>, v: Record<string, boolean>) => {
    let captured = false;
    const newBoxes = { ...boxes };
    let gainedP1 = 0;
    let gainedP2 = 0;

    for (let r = 0; r < GRID_SIZE - 1; r++) {
      for (let c = 0; c < GRID_SIZE - 1; c++) {
        const boxKey = `${r}-${c}`;
        if (!newBoxes[boxKey]) {
          const top = h[`${r}-${c}`];
          const bottom = h[`${r + 1}-${c}`];
          const left = v[`${r}-${c}`];
          const right = v[`${r}-${c + 1}`];

          if (top && bottom && left && right) {
            captured = true;
            const owner = isP1Turn ? 'P1' : 'P2';
            newBoxes[boxKey] = owner;
            if (isP1Turn) gainedP1++;
            else gainedP2++;
            try { Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success); } catch {}
          }
        }
      }
    }

    setBoxes(newBoxes);
    setP1Score(s => s + gainedP1);
    setP2Score(s => s + gainedP2);

    if (!captured) {
      setIsP1Turn(!isP1Turn);
    }
  };

  return (
    <GradientContainer variant="light">
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.topBar}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <Text style={styles.backBtnText}>‹ Back</Text>
          </TouchableOpacity>
          <Text style={[typography.h3, styles.title]}>Dots and Boxes</Text>
          <Badge
            label={isP1Turn ? "YOUR TURN (💖)" : "PARTNER'S TURN (💜)"}
            variant={isP1Turn ? 'primary' : 'lavender'}
          />
        </View>

        {/* Score Board */}
        <View style={styles.scoreRow}>
          <View style={styles.scorePill}>
            <Text style={styles.scoreLabel}>You (💖)</Text>
            <Text style={styles.scoreNum}>{p1Score} boxes</Text>
          </View>
          <View style={styles.scorePill}>
            <Text style={styles.scoreLabel}>Partner (💜)</Text>
            <Text style={styles.scoreNum}>{p2Score} boxes</Text>
          </View>
        </View>

        {/* Dots & Boxes Interactive Canvas */}
        <GlassCard style={styles.boardCard} variant="glow">
          <View style={styles.canvas}>
            {Array.from({ length: GRID_SIZE }, (_, r) => (
              <View key={r} style={styles.dotRow}>
                {Array.from({ length: GRID_SIZE }, (_, c) => (
                  <View key={c} style={styles.node}>
                    {/* The Dot */}
                    <View style={styles.dot} />

                    {/* Horizontal Line to the right */}
                    {c < GRID_SIZE - 1 && (
                      <TouchableOpacity
                        activeOpacity={0.7}
                        onPress={() => toggleHLine(r, c)}
                        style={[
                          styles.hLine,
                          hLines[`${r}-${c}`] && styles.lineActive,
                        ]}
                      />
                    )}

                    {/* Vertical Line downwards */}
                    {r < GRID_SIZE - 1 && (
                      <TouchableOpacity
                        activeOpacity={0.7}
                        onPress={() => toggleVLine(r, c)}
                        style={[
                          styles.vLine,
                          vLines[`${r}-${c}`] && styles.lineActive,
                        ]}
                      />
                    )}

                    {/* Box Center Icon */}
                    {r < GRID_SIZE - 1 && c < GRID_SIZE - 1 && (
                      <View style={styles.boxCenter}>
                        {boxes[`${r}-${c}`] && (
                          <Text style={styles.boxEmoji}>
                            {boxes[`${r}-${c}`] === 'P1' ? '💖' : '💜'}
                          </Text>
                        )}
                      </View>
                    )}
                  </View>
                ))}
              </View>
            ))}
          </View>
        </GlassCard>

        <Text style={[typography.caption, styles.helper]}>
          Tap lines to connect dots. Complete the 4th side to claim the box!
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
  scoreRow: {
    flexDirection: 'row',
    gap: spacing.md,
    marginBottom: spacing.lg,
  },
  scorePill: {
    backgroundColor: colors.light.surfaceSecondary,
    paddingVertical: 6,
    paddingHorizontal: 16,
    borderRadius: borderRadius.round,
    alignItems: 'center',
  },
  scoreLabel: {
    fontSize: 11,
    color: colors.light.textSecondary,
    fontWeight: '700',
  },
  scoreNum: {
    fontSize: 16,
    color: colors.light.primaryDark,
    fontWeight: '800',
  },
  boardCard: {
    width: 320,
    height: 320,
    padding: spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  canvas: {
    width: 260,
    height: 260,
  },
  dotRow: {
    flexDirection: 'row',
    height: 80,
  },
  node: {
    width: 80,
    height: 80,
    position: 'relative',
  },
  dot: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: colors.light.primary,
    position: 'absolute',
    top: 0,
    left: 0,
    zIndex: 10,
  },
  hLine: {
    position: 'absolute',
    top: 4,
    left: 14,
    width: 66,
    height: 6,
    backgroundColor: 'rgba(0,0,0,0.08)',
    borderRadius: 3,
  },
  vLine: {
    position: 'absolute',
    top: 14,
    left: 4,
    width: 6,
    height: 66,
    backgroundColor: 'rgba(0,0,0,0.08)',
    borderRadius: 3,
  },
  lineActive: {
    backgroundColor: colors.light.primaryDark,
  },
  boxCenter: {
    position: 'absolute',
    top: 25,
    left: 25,
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  boxEmoji: {
    fontSize: 24,
  },
  helper: {
    color: colors.light.textSecondary,
    textAlign: 'center',
    marginTop: spacing.md,
  },
});
