import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Dimensions,
  Modal,
} from 'react-native';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { GradientContainer } from '../../components/common/GradientContainer';
import { GlassCard } from '../../components/common/GlassCard';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing, borderRadius } from '../../theme/spacing';
import { shadows } from '../../theme/shadows';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const PLAY_AREA_HEIGHT = 380;

type Mode = 'heart-connection' | 'two-sides' | 'love-puzzle' | 'collect-hearts';

interface HeartToken {
  id: number;
  x: number;
  y: number;
  side: 'left' | 'right';
  collected: boolean;
}

export default function TogetherWeWinScreen() {
  const router = useRouter();
  const [mode, setMode] = useState<Mode>('collect-hearts');

  // Player positions (percentage 0 - 100 within their half)
  const [p1X, setP1X] = useState(25);
  const [p1Y, setP1Y] = useState(50);
  const [p2X, setP2X] = useState(75);
  const [p2Y, setP2Y] = useState(50);

  const [score, setScore] = useState(0);
  const targetScore = 8;
  const [victory, setVictory] = useState(false);

  // Collectible Hearts on field
  const [hearts, setHearts] = useState<HeartToken[]>([
    { id: 1, x: 15, y: 30, side: 'left', collected: false },
    { id: 2, x: 35, y: 70, side: 'left', collected: false },
    { id: 3, x: 20, y: 80, side: 'left', collected: false },
    { id: 4, x: 38, y: 20, side: 'left', collected: false },
    { id: 5, x: 65, y: 25, side: 'right', collected: false },
    { id: 6, x: 85, y: 40, side: 'right', collected: false },
    { id: 7, x: 70, y: 75, side: 'right', collected: false },
    { id: 8, x: 88, y: 80, side: 'right', collected: false },
  ]);

  const movePlayer1 = (dx: number, dy: number) => {
    try { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); } catch {}
    setP1X(prev => Math.max(8, Math.min(42, prev + dx)));
    setP1Y(prev => Math.max(10, Math.min(85, prev + dy)));
  };

  const movePlayer2 = (dx: number, dy: number) => {
    try { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); } catch {}
    setP2X(prev => Math.max(58, Math.min(92, prev + dx)));
    setP2Y(prev => Math.max(10, Math.min(85, prev + dy)));
  };

  // Collision detection
  useEffect(() => {
    let collectedCount = 0;
    setHearts(prev =>
      prev.map(h => {
        if (h.collected) {
          collectedCount++;
          return h;
        }

        // Check P1 (left side)
        if (h.side === 'left') {
          const dist = Math.hypot(p1X - h.x, p1Y - h.y);
          if (dist < 12) {
            try { Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success); } catch {}
            collectedCount++;
            return { ...h, collected: true };
          }
        }

        // Check P2 (right side)
        if (h.side === 'right') {
          const dist = Math.hypot(p2X - h.x, p2Y - h.y);
          if (dist < 12) {
            try { Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success); } catch {}
            collectedCount++;
            return { ...h, collected: true };
          }
        }

        return h;
      })
    );

    setScore(collectedCount);

    if (collectedCount >= targetScore && !victory) {
      setVictory(true);
      try { Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success); } catch {}
    }
  }, [p1X, p1Y, p2X, p2Y]);

  const resetGame = () => {
    setP1X(25);
    setP1Y(50);
    setP2X(75);
    setP2Y(50);
    setScore(0);
    setVictory(false);
    setHearts(prev => prev.map(h => ({ ...h, collected: false })));
  };

  return (
    <GradientContainer variant="dark">
      {/* Top Bar */}
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Text style={styles.backBtnText}>‹ Back</Text>
        </TouchableOpacity>
        <View style={{ alignItems: 'center' }}>
          <Text style={[typography.h3, styles.title]}>Together We Win</Text>
          <Text style={[typography.caption, { color: colors.dark.textSecondary }]}>
            Mode: {mode.replace('-', ' ').toUpperCase()}
          </Text>
        </View>
        <TouchableOpacity onPress={resetGame} style={styles.resetBtn}>
          <Text style={styles.resetBtnText}>Restart</Text>
        </TouchableOpacity>
      </View>

      {/* Score Header */}
      <View style={styles.scoreHeader}>
        <Badge label={`HEARTS COLLECTED: ${score} / ${targetScore}`} variant="primary" />
        <Text style={styles.syncStatus}>🟢 Both Players Connected</Text>
      </View>

      {/* Shared Interactive Game World */}
      <View style={styles.gameWorld}>
        {/* Center Divider: Left half for Player 1, Right half for Player 2 */}
        <View style={styles.worldDivider} />

        {/* Hearts */}
        {hearts.map(h => (
          !h.collected ? (
            <View
              key={h.id}
              style={[
                styles.heartItem,
                {
                  left: `${h.x}%`,
                  top: `${h.y}%`,
                },
              ]}
            >
              <Text style={{ fontSize: 22 }}>💖</Text>
            </View>
          ) : null
        ))}

        {/* Player 1 (Left Side) */}
        <View
          style={[
            styles.playerToken,
            styles.player1Token,
            shadows.glow,
            { left: `${p1X}%`, top: `${p1Y}%` },
          ]}
        >
          <Text style={styles.playerEmoji}>👸</Text>
          <Text style={styles.playerLabel}>You</Text>
        </View>

        {/* Player 2 (Right Side) */}
        <View
          style={[
            styles.playerToken,
            styles.player2Token,
            shadows.glowPurple,
            { left: `${p2X}%`, top: `${p2Y}%` },
          ]}
        >
          <Text style={styles.playerEmoji}>🤴</Text>
          <Text style={styles.playerLabel}>Partner</Text>
        </View>
      </View>

      {/* Dual Opposite-Side Controls */}
      <View style={styles.controlsContainer}>
        {/* Left Side: Player 1 Controls */}
        <View style={styles.dpadHalf}>
          <Text style={styles.dpadTitle}>YOUR CONTROLS (LEFT)</Text>
          <View style={styles.dpad}>
            <TouchableOpacity style={styles.dpadBtn} onPress={() => movePlayer1(0, -12)}>
              <Text style={styles.dpadArrow}>▲</Text>
            </TouchableOpacity>
            <View style={styles.dpadRow}>
              <TouchableOpacity style={styles.dpadBtn} onPress={() => movePlayer1(-8, 0)}>
                <Text style={styles.dpadArrow}>◀</Text>
              </TouchableOpacity>
              <View style={styles.dpadCenter} />
              <TouchableOpacity style={styles.dpadBtn} onPress={() => movePlayer1(8, 0)}>
                <Text style={styles.dpadArrow}>▶</Text>
              </TouchableOpacity>
            </View>
            <TouchableOpacity style={styles.dpadBtn} onPress={() => movePlayer1(0, 12)}>
              <Text style={styles.dpadArrow}>▼</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Right Side: Player 2 Controls */}
        <View style={styles.dpadHalf}>
          <Text style={styles.dpadTitle}>PARTNER CONTROLS (RIGHT)</Text>
          <View style={styles.dpad}>
            <TouchableOpacity style={styles.dpadBtn} onPress={() => movePlayer2(0, -12)}>
              <Text style={styles.dpadArrow}>▲</Text>
            </TouchableOpacity>
            <View style={styles.dpadRow}>
              <TouchableOpacity style={styles.dpadBtn} onPress={() => movePlayer2(-8, 0)}>
                <Text style={styles.dpadArrow}>◀</Text>
              </TouchableOpacity>
              <View style={styles.dpadCenter} />
              <TouchableOpacity style={styles.dpadBtn} onPress={() => movePlayer2(8, 0)}>
                <Text style={styles.dpadArrow}>▶</Text>
              </TouchableOpacity>
            </View>
            <TouchableOpacity style={styles.dpadBtn} onPress={() => movePlayer2(0, 12)}>
              <Text style={styles.dpadArrow}>▼</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* Victory Celebration Modal */}
      <Modal visible={victory} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <GlassCard isDark style={styles.modalCard} variant="glow">
            <Text style={styles.victoryEmoji}>🎉💕🏆</Text>
            <Text style={[typography.h2, styles.victoryTitle]}>
              Two Hearts Beat As One!
            </Text>
            <Text style={[typography.body, styles.victoryDesc]}>
              You coordinated across both sides and collected every single heart together!
            </Text>
            <View style={styles.victoryScoreBox}>
              <Text style={[typography.h3, { color: colors.light.primary }]}>
                PERFECT COOPERATION
              </Text>
              <Text style={[typography.caption, { color: colors.dark.textSecondary }]}>
                100% Synchronization Score
              </Text>
            </View>
            <Button
              title="Play Next Stage"
              onPress={resetGame}
              style={{ marginTop: spacing.md }}
            />
            <Button
              title="Return to Game Center"
              variant="outline"
              onPress={() => router.back()}
              style={{ marginTop: spacing.xs }}
            />
          </GlassCard>
        </View>
      </Modal>
    </GradientContainer>
  );
}

const styles = StyleSheet.create({
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
  },
  backBtn: {
    padding: spacing.xs,
  },
  backBtnText: {
    color: colors.dark.text,
    fontSize: 18,
    fontWeight: '700',
  },
  title: {
    color: colors.dark.text,
  },
  resetBtn: {
    padding: spacing.xs,
  },
  resetBtnText: {
    color: colors.light.primary,
    fontSize: 14,
    fontWeight: '600',
  },
  scoreHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.xs,
  },
  syncStatus: {
    color: colors.dark.success,
    fontSize: 12,
    fontWeight: '600',
  },
  gameWorld: {
    height: PLAY_AREA_HEIGHT,
    marginHorizontal: spacing.md,
    borderRadius: borderRadius.xl,
    backgroundColor: '#0E0916',
    borderWidth: 1.5,
    borderColor: 'rgba(182, 156, 255, 0.3)',
    overflow: 'hidden',
    position: 'relative',
  },
  worldDivider: {
    position: 'absolute',
    left: '50%',
    top: 0,
    bottom: 0,
    width: 2,
    backgroundColor: 'rgba(255, 117, 169, 0.3)',
  },
  heartItem: {
    position: 'absolute',
    marginLeft: -11,
    marginTop: -11,
  },
  playerToken: {
    position: 'absolute',
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: -22,
    marginTop: -22,
  },
  player1Token: {
    backgroundColor: 'rgba(255, 117, 169, 0.3)',
    borderWidth: 2,
    borderColor: colors.light.primary,
  },
  player2Token: {
    backgroundColor: 'rgba(182, 156, 255, 0.3)',
    borderWidth: 2,
    borderColor: colors.light.lavender,
  },
  playerEmoji: {
    fontSize: 20,
  },
  playerLabel: {
    fontSize: 8,
    color: '#FFFFFF',
    fontWeight: '700',
  },
  controlsContainer: {
    flexDirection: 'row',
    flex: 1,
    paddingHorizontal: spacing.md,
    paddingTop: spacing.sm,
    justifyContent: 'space-between',
  },
  dpadHalf: {
    flex: 1,
    alignItems: 'center',
  },
  dpadTitle: {
    fontSize: 10,
    color: colors.dark.textSecondary,
    fontWeight: '700',
    letterSpacing: 1,
    marginBottom: 6,
  },
  dpad: {
    alignItems: 'center',
  },
  dpadRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 4,
  },
  dpadBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  dpadCenter: {
    width: 32,
    height: 32,
  },
  dpadArrow: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xl,
  },
  modalCard: {
    width: '100%',
    maxWidth: 400,
    alignItems: 'center',
    padding: spacing.xl,
  },
  victoryEmoji: {
    fontSize: 54,
    marginBottom: spacing.xs,
  },
  victoryTitle: {
    color: '#FFFFFF',
    textAlign: 'center',
  },
  victoryDesc: {
    color: colors.dark.textSecondary,
    textAlign: 'center',
    marginTop: spacing.xs,
  },
  victoryScoreBox: {
    backgroundColor: 'rgba(255, 117, 169, 0.15)',
    padding: spacing.md,
    borderRadius: borderRadius.lg,
    alignItems: 'center',
    marginTop: spacing.md,
    width: '100%',
  },
});
