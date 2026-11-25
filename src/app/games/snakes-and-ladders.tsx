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

// Ladders: start -> end (jump up)
const LADDERS: Record<number, number> = {
  4: 14,
  9: 31,
  20: 38,
  28: 84,
  40: 59,
  63: 81,
  71: 91,
};

// Snakes: start -> end (slide down)
const SNAKES: Record<number, number> = {
  17: 7,
  54: 34,
  62: 19,
  87: 24,
  93: 73,
  95: 75,
  99: 78,
};

export default function SnakesAndLaddersScreen() {
  const router = useRouter();
  const [p1Pos, setP1Pos] = useState(1);
  const [p2Pos, setP2Pos] = useState(1);
  const [isP1Turn, setIsP1Turn] = useState(true);
  const [dice, setDice] = useState<number | null>(null);
  const [rolling, setRolling] = useState(false);
  const [winner, setWinner] = useState<string | null>(null);

  const rollDice = () => {
    if (winner || rolling) return;
    try { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium); } catch {}
    setRolling(true);

    setTimeout(() => {
      const rolled = Math.floor(Math.random() * 6) + 1;
      setDice(rolled);
      setRolling(false);

      if (isP1Turn) {
        let next = p1Pos + rolled;
        if (next >= 100) {
          setP1Pos(100);
          setWinner('You (Princess 👸)');
          return;
        }
        if (LADDERS[next]) next = LADDERS[next];
        else if (SNAKES[next]) next = SNAKES[next];
        setP1Pos(next);
      } else {
        let next = p2Pos + rolled;
        if (next >= 100) {
          setP2Pos(100);
          setWinner('Partner (Prince 🤴)');
          return;
        }
        if (LADDERS[next]) next = LADDERS[next];
        else if (SNAKES[next]) next = SNAKES[next];
        setP2Pos(next);
      }

      setIsP1Turn(!isP1Turn);
    }, 450);
  };

  const resetGame = () => {
    setP1Pos(1);
    setP2Pos(1);
    setIsP1Turn(true);
    setDice(null);
    setWinner(null);
  };

  return (
    <GradientContainer variant="light">
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.topBar}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <Text style={styles.backBtnText}>‹ Back</Text>
          </TouchableOpacity>
          <Text style={[typography.h3, styles.title]}>Snakes & Ladders</Text>
          <TouchableOpacity onPress={resetGame} style={styles.resetBtn}>
            <Text style={styles.resetBtnText}>Restart</Text>
          </TouchableOpacity>
        </View>

        {/* Players Status */}
        <View style={styles.playerBar}>
          <View style={[styles.playerPill, isP1Turn && styles.pillActive]}>
            <Text style={styles.pEmoji}>👸 You</Text>
            <Text style={styles.pPos}>Tile {p1Pos} / 100</Text>
          </View>
          <View style={[styles.playerPill, !isP1Turn && styles.pillActive]}>
            <Text style={styles.pEmoji}>🤴 Partner</Text>
            <Text style={styles.pPos}>Tile {p2Pos} / 100</Text>
          </View>
        </View>

        {/* Mini 10x10 Board Representation */}
        <GlassCard style={styles.boardCard} variant="glow">
          <View style={styles.boardGrid}>
            {Array.from({ length: 100 }, (_, i) => {
              const tileNum = 100 - i;
              const hasP1 = p1Pos === tileNum;
              const hasP2 = p2Pos === tileNum;
              const isLadder = LADDERS[tileNum];
              const isSnake = SNAKES[tileNum];

              return (
                <View
                  key={tileNum}
                  style={[
                    styles.tile,
                    (tileNum % 2 === 0) ? styles.tileEven : styles.tileOdd,
                  ]}
                >
                  <Text style={styles.tileNumText}>{tileNum}</Text>
                  {isLadder && <Text style={styles.symbolText}>🪜</Text>}
                  {isSnake && <Text style={styles.symbolText}>🐍</Text>}
                  <View style={styles.tokensRow}>
                    {hasP1 && <Text style={styles.tokenEmoji}>👸</Text>}
                    {hasP2 && <Text style={styles.tokenEmoji}>🤴</Text>}
                  </View>
                </View>
              );
            })}
          </View>
        </GlassCard>

        {/* Dice Rolling Area */}
        <GlassCard style={styles.diceCard}>
          <Text style={[typography.caption, { color: colors.light.textSecondary }]}>
            {winner ? 'GAME OVER' : (isP1Turn ? "YOUR TURN TO ROLL" : "PARTNER'S TURN TO ROLL")}
          </Text>

          <View style={styles.diceDisplay}>
            <Text style={styles.diceNumber}>{rolling ? '🎲' : (dice !== null ? `🎲 ${dice}` : '🎲')}</Text>
          </View>

          {!winner ? (
            <Button
              title={rolling ? 'Rolling...' : 'Roll Dice 🎲'}
              onPress={rollDice}
              loading={rolling}
              style={{ width: '100%', maxWidth: 220 }}
            />
          ) : (
            <View style={{ alignItems: 'center' }}>
              <Text style={[typography.h3, { color: colors.light.primaryDark, marginVertical: 4 }]}>
                🎉 {winner} reached tile 100!
              </Text>
              <Button title="Play Again" onPress={resetGame} style={{ marginTop: spacing.sm }} />
            </View>
          )}
        </GlassCard>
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
  playerBar: {
    flexDirection: 'row',
    gap: spacing.md,
    marginBottom: spacing.sm,
    width: '100%',
    justifyContent: 'center',
  },
  playerPill: {
    backgroundColor: colors.light.surfaceSecondary,
    paddingVertical: 6,
    paddingHorizontal: 16,
    borderRadius: borderRadius.round,
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: 'transparent',
  },
  pillActive: {
    borderColor: colors.light.primary,
    backgroundColor: 'rgba(255, 235, 245, 0.95)',
  },
  pEmoji: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.light.text,
  },
  pPos: {
    fontSize: 11,
    color: colors.light.primaryDark,
    fontWeight: '800',
  },
  boardCard: {
    width: 330,
    height: 330,
    padding: 0,
    overflow: 'hidden',
    marginBottom: spacing.md,
  },
  boardGrid: {
    width: '100%',
    height: '100%',
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  tile: {
    width: '10%',
    height: '10%',
    borderWidth: 0.5,
    borderColor: 'rgba(0,0,0,0.06)',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  tileEven: {
    backgroundColor: '#FFF0F5',
  },
  tileOdd: {
    backgroundColor: '#FFFFFF',
  },
  tileNumText: {
    fontSize: 7,
    position: 'absolute',
    top: 1,
    left: 2,
    color: colors.light.textTertiary,
  },
  symbolText: {
    fontSize: 9,
  },
  tokensRow: {
    flexDirection: 'row',
  },
  tokenEmoji: {
    fontSize: 11,
  },
  diceCard: {
    width: '100%',
    maxWidth: 330,
    alignItems: 'center',
    padding: spacing.md,
    marginBottom: spacing.xxl,
  },
  diceDisplay: {
    marginVertical: spacing.xs,
  },
  diceNumber: {
    fontSize: 32,
    fontWeight: '800',
    color: colors.light.primaryDark,
  },
});
