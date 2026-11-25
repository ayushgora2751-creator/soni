import React, { useState, useEffect, useRef } from 'react';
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

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const PLAY_AREA_HEIGHT = 380;

interface FallingHeart {
  id: number;
  x: number; // 0 to 100%
  y: number; // 0 to 100%
  type: 'pink' | 'golden' | 'star' | 'thorn';
  points: number;
  icon: string;
}

export default function HeartCatcherScreen() {
  const router = useRouter();
  const [isPlaying, setIsPlaying] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(1);
  const [p1X, setP1X] = useState(25); // Player 1 basket position (0-45%)
  const [p2X, setP2X] = useState(75); // Player 2 basket position (55-100%)
  const [fallingItems, setFallingItems] = useState<FallingHeart[]>([]);
  const [gameOver, setGameOver] = useState(false);
  const [highScore, setHighScore] = useState(350);

  const timerRef = useRef<any>(null);
  const animRef = useRef<any>(null);
  const nextId = useRef(1);

  // Start or reset game
  const startGame = () => {
    try { Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success); } catch {}
    setScore(0);
    setCombo(1);
    setTimeLeft(30);
    setFallingItems([]);
    setGameOver(false);
    setIsPlaying(true);
    setP1X(25);
    setP2X(75);
  };

  // Timer countdown
  useEffect(() => {
    if (!isPlaying) return;
    timerRef.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timerRef.current!);
          clearInterval(animRef.current!);
          setIsPlaying(false);
          setGameOver(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying]);

  // Falling physics & spawn loop
  useEffect(() => {
    if (!isPlaying) return;

    animRef.current = setInterval(() => {
      // 1. Chance to spawn new falling heart
      if (Math.random() < 0.35) {
        const types: ('pink' | 'golden' | 'star' | 'thorn')[] = ['pink', 'pink', 'golden', 'star', 'thorn'];
        const chosen = types[Math.floor(Math.random() * types.length)];
        let pts = 10;
        let icon = '💖';
        if (chosen === 'golden') { pts = 25; icon = '💛'; }
        if (chosen === 'star') { pts = 50; icon = '🌟'; }
        if (chosen === 'thorn') { pts = -20; icon = '🥀'; }

        const newItem: FallingHeart = {
          id: nextId.current++,
          x: Math.floor(Math.random() * 88) + 6,
          y: 0,
          type: chosen,
          points: pts,
          icon,
        };
        setFallingItems(prev => [...prev.slice(-15), newItem]);
      }

      // 2. Move items downward and detect catches
      setFallingItems(prev => {
        const remaining: FallingHeart[] = [];
        for (const item of prev) {
          const nextY = item.y + 4.5;
          // Check collision near bottom (y between 78 and 92)
          if (nextY >= 78 && nextY <= 92) {
            const caughtByP1 = Math.abs(item.x - p1X) < 14;
            const caughtByP2 = Math.abs(item.x - p2X) < 14;

            if (caughtByP1 || caughtByP2) {
              if (item.type === 'thorn') {
                try { Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error); } catch {}
                setScore(s => Math.max(0, s + item.points));
                setCombo(1);
              } else {
                try { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium); } catch {}
                setScore(s => s + item.points * combo);
                setCombo(c => Math.min(5, c + 1));
              }
              continue; // Caught, remove from screen
            }
          }

          if (nextY < 100) {
            remaining.push({ ...item, y: nextY });
          } else {
            // Heart hit ground
            if (item.type !== 'thorn') {
              setCombo(1);
            }
          }
        }
        return remaining;
      });
    }, 100);

    return () => {
      if (animRef.current) clearInterval(animRef.current);
    };
  }, [isPlaying, p1X, p2X, combo]);

  const moveP1 = (dir: 'left' | 'right') => {
    try { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); } catch {}
    setP1X(x => Math.max(8, Math.min(46, dir === 'left' ? x - 8 : x + 8)));
  };

  const moveP2 = (dir: 'left' | 'right') => {
    try { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); } catch {}
    setP2X(x => Math.max(54, Math.min(92, dir === 'left' ? x - 8 : x + 8)));
  };

  return (
    <GradientContainer variant="dark">
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <Text style={styles.backText}>← Back</Text>
          </TouchableOpacity>
          <View style={styles.titleContainer}>
            <Text style={[typography.h3, styles.title]}>Heart Catcher</Text>
            <Badge label="COOPERATIVE CATCHER" variant="primary" />
          </View>
        </View>

        {/* Stats Row */}
        <GlassCard style={styles.statsCard}>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>CO-OP SCORE</Text>
            <Text style={styles.statValue}>{score}</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>COMBO</Text>
            <Text style={[styles.statValue, { color: colors.light.primary }]}>{combo}x</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>TIME LEFT</Text>
            <Text style={[styles.statValue, timeLeft <= 5 && { color: '#FF4D6D' }]}>
              {timeLeft}s
            </Text>
          </View>
        </GlassCard>

        {/* Game Stage Area */}
        <View style={styles.stage}>
          <View style={styles.midline} />

          {/* Falling Items */}
          {fallingItems.map(item => (
            <View
              key={item.id}
              style={[
                styles.fallingItem,
                { left: `${item.x}%`, top: `${item.y}%` },
              ]}
            >
              <Text style={styles.itemEmoji}>{item.icon}</Text>
            </View>
          ))}

          {/* P1 Basket */}
          <View style={[styles.basket, styles.p1Basket, { left: `${p1X - 7}%` }]}>
            <Text style={styles.basketIcon}>🧺</Text>
            <Text style={styles.basketLabel}>You</Text>
          </View>

          {/* P2 Basket */}
          <View style={[styles.basket, styles.p2Basket, { left: `${p2X - 7}%` }]}>
            <Text style={styles.basketIcon}>🧺</Text>
            <Text style={styles.basketLabel}>Partner</Text>
          </View>

          {/* Start Screen Overlay */}
          {!isPlaying && !gameOver && (
            <View style={styles.overlay}>
              <Text style={styles.overlayIcon}>💞</Text>
              <Text style={[typography.h3, styles.overlayTitle]}>Catch the Love!</Text>
              <Text style={styles.overlayText}>
                Cooperate to catch falling hearts! Partner 1 controls the left basket, Partner 2 controls the right basket. Avoid withered thorns!
              </Text>
              <Button title="Start Catching ♡" onPress={startGame} style={{ marginTop: spacing.md }} />
            </View>
          )}
        </View>

        {/* Dual Controls */}
        <View style={styles.controlsRow}>
          {/* Partner 1 Controls */}
          <View style={styles.controlGroup}>
            <Text style={styles.controlTitle}>Partner 1 (Left)</Text>
            <View style={styles.btnRow}>
              <TouchableOpacity
                onPress={() => moveP1('left')}
                disabled={!isPlaying}
                style={[styles.arrowBtn, !isPlaying && styles.btnDisabled]}
              >
                <Text style={styles.arrowText}>◀</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => moveP1('right')}
                disabled={!isPlaying}
                style={[styles.arrowBtn, !isPlaying && styles.btnDisabled]}
              >
                <Text style={styles.arrowText}>▶</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Partner 2 Controls */}
          <View style={styles.controlGroup}>
            <Text style={styles.controlTitle}>Partner 2 (Right)</Text>
            <View style={styles.btnRow}>
              <TouchableOpacity
                onPress={() => moveP2('left')}
                disabled={!isPlaying}
                style={[styles.arrowBtn, !isPlaying && styles.btnDisabled]}
              >
                <Text style={styles.arrowText}>◀</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => moveP2('right')}
                disabled={!isPlaying}
                style={[styles.arrowBtn, !isPlaying && styles.btnDisabled]}
              >
                <Text style={styles.arrowText}>▶</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Game Over Modal */}
        <Modal visible={gameOver} transparent animationType="fade">
          <View style={styles.modalBg}>
            <GlassCard variant="glow" style={styles.modalCard}>
              <Text style={styles.modalEmoji}>🎉</Text>
              <Text style={[typography.h2, styles.modalTitle]}>Incredible Teamwork!</Text>
              <Text style={styles.modalScore}>Combined Score: {score}</Text>
              <Text style={styles.modalMessage}>
                {score > 300
                  ? '✨ Unstoppable Soulmates! Your reflexes and love are in perfect harmony!'
                  : score > 150
                  ? '💖 Great chemistry! You caught each other’s hearts with passion!'
                  : '🌸 Sweet effort! Practice makes love even stronger!'}
              </Text>
              <View style={styles.modalBtnRow}>
                <Button title="Play Again" onPress={startGame} style={{ flex: 1 }} />
                <Button title="Exit" variant="secondary" onPress={() => router.back()} style={{ flex: 1 }} />
              </View>
            </GlassCard>
          </View>
        </Modal>
      </View>
    </GradientContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50,
    paddingHorizontal: spacing.md,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  backButton: {
    padding: spacing.xs,
  },
  backText: {
    color: '#FFF',
    fontSize: 15,
  },
  titleContainer: {
    flex: 1,
    alignItems: 'center',
    marginRight: 40,
  },
  title: {
    color: '#FFF',
    marginBottom: 2,
  },
  statsCard: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: spacing.sm,
    marginBottom: spacing.sm,
  },
  statBox: {
    alignItems: 'center',
  },
  statLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: 'rgba(255,255,255,0.6)',
    letterSpacing: 1,
  },
  statValue: {
    fontSize: 22,
    fontWeight: '900',
    color: '#FFF',
    marginTop: 2,
  },
  stage: {
    height: PLAY_AREA_HEIGHT,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: borderRadius.xl,
    borderWidth: 1.5,
    borderColor: 'rgba(255, 117, 169, 0.3)',
    position: 'relative',
    overflow: 'hidden',
  },
  midline: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: '50%',
    width: 1,
    borderStyle: 'dashed',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.15)',
  },
  fallingItem: {
    position: 'absolute',
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  itemEmoji: {
    fontSize: 24,
  },
  basket: {
    position: 'absolute',
    bottom: 12,
    width: 50,
    alignItems: 'center',
  },
  p1Basket: {
    backgroundColor: 'rgba(255, 117, 169, 0.25)',
    borderRadius: borderRadius.md,
    paddingVertical: 2,
  },
  p2Basket: {
    backgroundColor: 'rgba(182, 156, 255, 0.25)',
    borderRadius: borderRadius.md,
    paddingVertical: 2,
  },
  basketIcon: {
    fontSize: 26,
  },
  basketLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: '#FFF',
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(23, 16, 32, 0.88)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xl,
  },
  overlayIcon: {
    fontSize: 48,
    marginBottom: spacing.xs,
  },
  overlayTitle: {
    color: '#FFF',
    textAlign: 'center',
  },
  overlayText: {
    color: 'rgba(255,255,255,0.7)',
    textAlign: 'center',
    marginTop: spacing.xs,
    lineHeight: 20,
    fontSize: 13,
  },
  controlsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: spacing.md,
    gap: spacing.md,
  },
  controlGroup: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    padding: spacing.sm,
    borderRadius: borderRadius.lg,
    alignItems: 'center',
  },
  controlTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.light.primary,
    marginBottom: spacing.xs,
  },
  btnRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  arrowBtn: {
    width: 54,
    height: 48,
    backgroundColor: colors.light.surfaceSecondary,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnDisabled: {
    opacity: 0.4,
  },
  arrowText: {
    fontSize: 20,
    color: '#FFF',
  },
  modalBg: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.75)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.lg,
  },
  modalCard: {
    width: '100%',
    padding: spacing.xl,
    alignItems: 'center',
  },
  modalEmoji: {
    fontSize: 48,
    marginBottom: spacing.xs,
  },
  modalTitle: {
    color: '#FFF',
    textAlign: 'center',
  },
  modalScore: {
    fontSize: 20,
    fontWeight: '800',
    color: colors.light.primary,
    marginVertical: spacing.xs,
  },
  modalMessage: {
    color: 'rgba(255,255,255,0.8)',
    textAlign: 'center',
    marginVertical: spacing.md,
    lineHeight: 20,
    fontSize: 14,
  },
  modalBtnRow: {
    flexDirection: 'row',
    gap: spacing.md,
    width: '100%',
    marginTop: spacing.sm,
  },
});
