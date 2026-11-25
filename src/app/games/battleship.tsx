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

const BOARD_SIZE = 5;

export default function BattleshipScreen() {
  const router = useRouter();
  // Hidden ships at coordinates
  const [enemyShips] = useState<string[]>(['0-1', '0-2', '2-3', '3-3', '4-0']);
  const [shotsFired, setShotsFired] = useState<string[]>([]);
  const [hits, setHits] = useState<string[]>([]);

  const handleStrike = (r: number, c: number) => {
    const key = `${r}-${c}`;
    if (shotsFired.includes(key)) return;

    try { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium); } catch {}
    setShotsFired(prev => [...prev, key]);

    if (enemyShips.includes(key)) {
      try { Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success); } catch {}
      setHits(prev => [...prev, key]);
    }
  };

  const isWon = hits.length >= enemyShips.length;

  const resetGame = () => {
    setShotsFired([]);
    setHits([]);
  };

  return (
    <GradientContainer variant="light">
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.topBar}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <Text style={styles.backBtnText}>‹ Back</Text>
          </TouchableOpacity>
          <Text style={[typography.h3, styles.title]}>Love Battleship</Text>
          <TouchableOpacity onPress={resetGame} style={styles.resetBtn}>
            <Text style={styles.resetBtnText}>Restart</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.statusRow}>
          <Badge
            label={isWon ? "ALL SHIPS DISCOVERED! 🏆" : `SHIPS SUNK: ${hits.length} / ${enemyShips.length}`}
            variant={isWon ? "success" : "primary"}
          />
        </View>

        {/* 5x5 Battleship Radar */}
        <GlassCard style={styles.radarCard} variant="glow">
          <View style={styles.grid}>
            {Array.from({ length: BOARD_SIZE }, (_, r) => (
              <View key={r} style={styles.row}>
                {Array.from({ length: BOARD_SIZE }, (_, c) => {
                  const key = `${r}-${c}`;
                  const isFired = shotsFired.includes(key);
                  const isHit = hits.includes(key);

                  return (
                    <TouchableOpacity
                      key={c}
                      activeOpacity={0.7}
                      disabled={isFired || isWon}
                      onPress={() => handleStrike(r, c)}
                      style={[
                        styles.cell,
                        isFired && (isHit ? styles.cellHit : styles.cellMiss),
                      ]}
                    >
                      <Text style={styles.cellEmoji}>
                        {isHit ? '💥' : isFired ? '🌊' : '❔'}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            ))}
          </View>
        </GlassCard>

        <Text style={[typography.caption, styles.helper]}>
          Tap any coordinate to send a sonar ping and discover your partner's fleet!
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
  statusRow: {
    marginBottom: spacing.md,
  },
  radarCard: {
    width: 320,
    height: 320,
    padding: 8,
    backgroundColor: '#7956C8',
  },
  grid: {
    width: '100%',
    height: '100%',
    gap: 6,
  },
  row: {
    flexDirection: 'row',
    flex: 1,
    gap: 6,
  },
  cell: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cellHit: {
    backgroundColor: '#FF75A9',
  },
  cellMiss: {
    backgroundColor: '#351F5E',
  },
  cellEmoji: {
    fontSize: 22,
  },
  helper: {
    color: colors.light.textSecondary,
    textAlign: 'center',
    marginTop: spacing.md,
  },
});
