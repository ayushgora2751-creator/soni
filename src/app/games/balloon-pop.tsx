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

interface Balloon {
  id: number;
  x: number; // percentage
  y: number; // percentage from top (100 to -10)
  color: string;
  emoji: string;
  message: string;
  points: number;
}

const LOVE_NOTES = [
  'Your smile melts my heart every single day ✨',
  'I fall in love with you more each morning 💖',
  'Holding your hand feels like home 🏡',
  'You make ordinary days extraordinary 🌟',
  'Forever grateful for your warmth & kindness 🌸',
  'Coupon: Redeemable for a midnight ice cream date! 🍦',
  'Coupon: 20-minute cuddle session anytime! 🫂',
  'You are my absolute favorite adventure 🗺️',
];

export default function BalloonPopScreen() {
  const router = useRouter();

  const [isPlaying, setIsPlaying] = useState(true);
  const [balloons, setBalloons] = useState<Balloon[]>([]);
  const [poppedCount, setPoppedCount] = useState(0);
  const [score, setScore] = useState(0);
  const [lastMessage, setLastMessage] = useState<string | null>(null);
  const [timeLeft, setTimeLeft] = useState(30);
  const [gameOver, setGameOver] = useState(false);

  const loopRef = useRef<any>(null);
  const timerRef = useRef<any>(null);
  const nextId = useRef(1);

  // Timer
  useEffect(() => {
    if (!isPlaying) return;
    timerRef.current = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) {
          clearInterval(timerRef.current!);
          clearInterval(loopRef.current!);
          setIsPlaying(false);
          setGameOver(true);
          return 0;
        }
        return t - 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying]);

  // Balloon animation and spawning loop
  useEffect(() => {
    if (!isPlaying) return;

    loopRef.current = setInterval(() => {
      // Chance to spawn new balloon
      if (Math.random() < 0.45) {
        const balloonTypes = [
          { color: '#FF75A9', emoji: '🎈', pts: 15 },
          { color: '#B69CFF', emoji: '💜', pts: 20 },
          { color: '#FFD700', emoji: '✨', pts: 35 },
          { color: '#E94D91', emoji: '💖', pts: 25 },
        ];
        const chosen = balloonTypes[Math.floor(Math.random() * balloonTypes.length)];
        const msg = LOVE_NOTES[Math.floor(Math.random() * LOVE_NOTES.length)];

        const newBalloon: Balloon = {
          id: nextId.current++,
          x: Math.floor(Math.random() * 75) + 10,
          y: 95,
          color: chosen.color,
          emoji: chosen.emoji,
          message: msg,
          points: chosen.pts,
        };

        setBalloons(prev => [...prev.slice(-12), newBalloon]);
      }

      // Float upward
      setBalloons(prev => {
        return prev
          .map(b => ({ ...b, y: b.y - 3.5 }))
          .filter(b => b.y > -10);
      });
    }, 120);

    return () => {
      if (loopRef.current) clearInterval(loopRef.current);
    };
  }, [isPlaying]);

  const popBalloon = (b: Balloon) => {
    try { Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success); } catch {}
    setBalloons(prev => prev.filter(item => item.id !== b.id));
    setPoppedCount(c => c + 1);
    setScore(s => s + b.points);
    setLastMessage(b.message);
  };

  const resetGame = () => {
    setScore(0);
    setPoppedCount(0);
    setTimeLeft(30);
    setLastMessage(null);
    setGameOver(false);
    setIsPlaying(true);
    setBalloons([]);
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
            <Text style={[typography.h3, styles.title]}>Balloon Pop</Text>
            <Badge label="CO-OP LOVE POP" variant="primary" />
          </View>
        </View>

        {/* Stats Row */}
        <GlassCard style={styles.statsCard}>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>POPPED</Text>
            <Text style={styles.statValue}>{poppedCount} 🎈</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>CO-OP SCORE</Text>
            <Text style={[styles.statValue, { color: colors.light.primary }]}>{score}</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>TIME</Text>
            <Text style={[styles.statValue, timeLeft <= 5 && { color: '#FF4D6D' }]}>
              {timeLeft}s
            </Text>
          </View>
        </GlassCard>

        {/* Love Note Banner */}
        <View style={styles.noteBanner}>
          <Text style={styles.noteText}>
            {lastMessage || 'Pop floating balloons to reveal secret love messages!'}
          </Text>
        </View>

        {/* Floating Sky Stage */}
        <View style={styles.skyStage}>
          {balloons.map(b => (
            <TouchableOpacity
              key={b.id}
              activeOpacity={0.6}
              onPress={() => popBalloon(b)}
              style={[
                styles.balloonTouch,
                { left: `${b.x}%`, top: `${b.y}%` },
              ]}
            >
              <View style={[styles.balloonCircle, { borderColor: b.color }]}>
                <Text style={styles.balloonEmoji}>{b.emoji}</Text>
              </View>
              <View style={styles.balloonString} />
            </TouchableOpacity>
          ))}
        </View>

        {/* Game Over Modal */}
        <Modal visible={gameOver} transparent animationType="fade">
          <View style={styles.modalBg}>
            <GlassCard variant="glow" style={styles.modalCard}>
              <Text style={styles.modalEmoji}>🎊</Text>
              <Text style={[typography.h2, styles.modalTitle]}>Balloon Carnival Complete!</Text>
              <Text style={styles.modalScore}>Combined Score: {score}</Text>
              <Text style={styles.modalDesc}>
                Together you popped {poppedCount} heart balloons and unleashed a shower of sweet love notes!
              </Text>

              <View style={styles.modalBtnRow}>
                <Button title="Pop Again" onPress={resetGame} style={{ flex: 1 }} />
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
    marginBottom: spacing.xs,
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
    paddingVertical: spacing.xs,
    marginBottom: spacing.xs,
  },
  statBox: {
    alignItems: 'center',
  },
  statLabel: {
    fontSize: 9,
    color: 'rgba(255,255,255,0.6)',
    fontWeight: '700',
  },
  statValue: {
    fontSize: 20,
    fontWeight: '900',
    color: '#FFF',
    marginTop: 2,
  },
  noteBanner: {
    backgroundColor: 'rgba(255, 117, 169, 0.2)',
    borderRadius: borderRadius.md,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
    borderWidth: 1,
    borderColor: 'rgba(255, 117, 169, 0.4)',
    marginBottom: spacing.xs,
    minHeight: 36,
    justifyContent: 'center',
  },
  noteText: {
    color: '#FFF',
    fontSize: 12,
    fontStyle: 'italic',
    textAlign: 'center',
  },
  skyStage: {
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderRadius: borderRadius.xl,
    borderWidth: 1.5,
    borderColor: 'rgba(182, 156, 255, 0.3)',
    position: 'relative',
    overflow: 'hidden',
    marginBottom: spacing.md,
  },
  balloonTouch: {
    position: 'absolute',
    alignItems: 'center',
    width: 64,
    height: 74,
  },
  balloonCircle: {
    width: 54,
    height: 58,
    borderRadius: 27,
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  balloonEmoji: {
    fontSize: 28,
  },
  balloonString: {
    width: 2,
    height: 16,
    backgroundColor: 'rgba(255,255,255,0.4)',
  },
  modalBg: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.8)',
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
    fontSize: 54,
  },
  modalTitle: {
    color: '#FFF',
    textAlign: 'center',
    marginVertical: spacing.xs,
  },
  modalScore: {
    fontSize: 20,
    fontWeight: '800',
    color: colors.light.primary,
    marginVertical: spacing.xs,
  },
  modalDesc: {
    color: 'rgba(255,255,255,0.8)',
    textAlign: 'center',
    fontSize: 13,
    lineHeight: 18,
    marginVertical: spacing.sm,
  },
  modalBtnRow: {
    flexDirection: 'row',
    gap: spacing.md,
    width: '100%',
    marginTop: spacing.sm,
  },
});
