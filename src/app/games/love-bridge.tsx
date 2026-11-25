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

const TOTAL_SEGMENTS = 6;

interface BridgeStone {
  id: number;
  name: string;
  emoji: string;
  quote: string;
  placed: boolean;
}

const BRIDGE_STONES: Omit<BridgeStone, 'placed'>[] = [
  { id: 1, name: 'Trust', emoji: '💎', quote: 'Believing in each other without hesitation' },
  { id: 2, name: 'Communication', emoji: '💬', quote: 'Speaking our hearts openly and kindly' },
  { id: 3, name: 'Shared Dreams', emoji: '🌟', quote: 'Building our future hand in hand' },
  { id: 4, name: 'Laughter', emoji: '✨', quote: 'Finding endless joy in simple moments' },
  { id: 5, name: 'Patience & Grace', emoji: '🕊️', quote: 'Holding space for each other through thick and thin' },
  { id: 6, name: 'Unconditional Love', emoji: '💖', quote: 'Choosing each other every single day' },
];

export default function LoveBridgeScreen() {
  const router = useRouter();

  const [stones, setStones] = useState<BridgeStone[]>(
    BRIDGE_STONES.map(s => ({ ...s, placed: false }))
  );
  const [currentIdx, setCurrentIdx] = useState(0);
  const [turn, setTurn] = useState<'p1' | 'p2'>('p1');
  const [syncTiming, setSyncTiming] = useState(50); // Indicator 0-100 moving back and forth
  const [syncSuccess, setSyncSuccess] = useState<boolean | null>(null);
  const [victory, setVictory] = useState(false);

  // Moving sync meter back and forth
  useEffect(() => {
    if (victory) return;
    let dir = 1;
    const interval = setInterval(() => {
      setSyncTiming(prev => {
        if (prev >= 90) dir = -1;
        if (prev <= 10) dir = 1;
        return prev + dir * 4;
      });
    }, 50);

    return () => clearInterval(interval);
  }, [victory]);

  const placeNextStone = () => {
    // Check if within green zone (40-60)
    const isGoodTiming = syncTiming >= 35 && syncTiming <= 65;

    if (isGoodTiming) {
      try { Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success); } catch {}
      setSyncSuccess(true);

      const nextStones = [...stones];
      nextStones[currentIdx].placed = true;
      setStones(nextStones);

      if (currentIdx + 1 >= TOTAL_SEGMENTS) {
        setVictory(true);
      } else {
        setCurrentIdx(prev => prev + 1);
        setTurn(prev => (prev === 'p1' ? 'p2' : 'p1'));
      }
    } else {
      try { Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning); } catch {}
      setSyncSuccess(false);
    }

    setTimeout(() => {
      setSyncSuccess(null);
    }, 1200);
  };

  const resetGame = () => {
    try { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium); } catch {}
    setStones(BRIDGE_STONES.map(s => ({ ...s, placed: false })));
    setCurrentIdx(0);
    setTurn('p1');
    setVictory(false);
    setSyncSuccess(null);
  };

  const placedCount = stones.filter(s => s.placed).length;

  return (
    <GradientContainer variant="dark">
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <Text style={styles.backText}>← Back</Text>
          </TouchableOpacity>
          <View style={styles.titleContainer}>
            <Text style={[typography.h3, styles.title]}>Love Bridge</Text>
            <Badge label="COOPERATIVE TIMING" variant="primary" />
          </View>
        </View>

        {/* Chasm & Bridge Canvas */}
        <View style={styles.canyonStage}>
          {/* Left Cliff */}
          <View style={styles.leftCliff}>
            <Text style={styles.cliffAvatar}>👩‍❤️‍👨</Text>
            <Text style={styles.cliffLabel}>Partner 1</Text>
          </View>

          {/* Bridge Pathway */}
          <View style={styles.bridgeTrack}>
            {stones.map((st, i) => (
              <View
                key={st.id}
                style={[
                  styles.bridgeKeystone,
                  st.placed ? styles.keystonePlaced : styles.keystoneHollow,
                ]}
              >
                <Text style={styles.keystoneIcon}>{st.placed ? st.emoji : '○'}</Text>
                <Text style={styles.keystoneName} numberOfLines={1}>{st.name}</Text>
              </View>
            ))}
          </View>

          {/* Right Cliff */}
          <View style={styles.rightCliff}>
            <Text style={styles.cliffAvatar}>💍</Text>
            <Text style={styles.cliffLabel}>Partner 2</Text>
          </View>
        </View>

        {/* Current Pillar Status */}
        <GlassCard style={styles.currentCard}>
          <Text style={styles.stoneLabel}>
            PILLAR {currentIdx + 1} OF {TOTAL_SEGMENTS}
          </Text>
          <Text style={[typography.h3, styles.stoneTitle]}>
            {BRIDGE_STONES[currentIdx]?.emoji} {BRIDGE_STONES[currentIdx]?.name}
          </Text>
          <Text style={styles.stoneQuote}>
            "{BRIDGE_STONES[currentIdx]?.quote}"
          </Text>
        </GlassCard>

        {/* Turn & Synchronization Timing Slider */}
        <View style={styles.syncContainer}>
          <View style={styles.turnRow}>
            <Badge
              label={turn === 'p1' ? "Partner 1's Turn to Place" : "Partner 2's Turn to Place"}
              variant={turn === 'p1' ? 'primary' : 'lavender'}
            />
          </View>

          <Text style={styles.timingHint}>
            Tap when the pulsing heart is in the center Sweet Spot!
          </Text>

          {/* Bar */}
          <View style={styles.meterTrack}>
            <View style={styles.sweetSpot} />
            <View style={[styles.movingNeedle, { left: `${syncTiming}%` }]}>
              <Text style={styles.needleIcon}>💖</Text>
            </View>
          </View>

          {syncSuccess === true && (
            <Text style={styles.successFeedback}>✨ Perfect Harmony! Pillar Placed! ✨</Text>
          )}
          {syncSuccess === false && (
            <Text style={styles.failFeedback}>Oops! Off timing, try again together!</Text>
          )}
        </View>

        {/* Big Action Button */}
        <View style={styles.actionRow}>
          <Button
            title={`Lock In ${turn === 'p1' ? 'Partner 1' : 'Partner 2'} Pillar!`}
            onPress={placeNextStone}
            style={styles.actionBtn}
          />
        </View>

        {/* Celebration Modal */}
        <Modal visible={victory} transparent animationType="fade">
          <View style={styles.modalBg}>
            <GlassCard variant="glow" style={styles.modalCard}>
              <Text style={styles.modalEmoji}>🌉</Text>
              <Text style={[typography.h2, styles.modalTitle]}>Bridge Complete!</Text>
              <Text style={styles.modalDesc}>
                You built the Bridge of Eternal Love together stone by stone. No canyon or distance can ever keep your hearts apart!
              </Text>

              <View style={styles.vowBox}>
                <Text style={styles.vowHeader}>✨ Couple Affirmation</Text>
                <Text style={styles.vowBody}>
                  "Built on trust, laughter, patience, and love, our bridge stands strong forever."
                </Text>
              </View>

              <View style={styles.modalBtnRow}>
                <Button title="Play Again" onPress={resetGame} style={{ flex: 1 }} />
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
  canyonStage: {
    height: 180,
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: 'rgba(255, 117, 169, 0.3)',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.sm,
    overflow: 'hidden',
    marginBottom: spacing.sm,
  },
  leftCliff: {
    width: 60,
    alignItems: 'center',
    borderRightWidth: 2,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  rightCliff: {
    width: 60,
    alignItems: 'center',
    borderLeftWidth: 2,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  cliffAvatar: {
    fontSize: 26,
  },
  cliffLabel: {
    color: '#FFF',
    fontSize: 9,
    fontWeight: '700',
    marginTop: 2,
  },
  bridgeTrack: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingHorizontal: 4,
  },
  bridgeKeystone: {
    width: 38,
    height: 64,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 2,
  },
  keystonePlaced: {
    backgroundColor: 'rgba(255, 117, 169, 0.35)',
    borderWidth: 1.5,
    borderColor: colors.light.primary,
  },
  keystoneHollow: {
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.15)',
    borderStyle: 'dashed',
  },
  keystoneIcon: {
    fontSize: 16,
  },
  keystoneName: {
    fontSize: 7,
    color: '#FFF',
    fontWeight: '700',
    marginTop: 2,
    textAlign: 'center',
  },
  currentCard: {
    padding: spacing.md,
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  stoneLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: 'rgba(255,255,255,0.6)',
    letterSpacing: 1,
  },
  stoneTitle: {
    color: '#FFF',
    marginVertical: 4,
  },
  stoneQuote: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 12,
    fontStyle: 'italic',
    textAlign: 'center',
  },
  syncContainer: {
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  turnRow: {
    marginBottom: spacing.xs,
  },
  timingHint: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 11,
    marginBottom: spacing.sm,
  },
  meterTrack: {
    width: '100%',
    height: 32,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 16,
    position: 'relative',
    justifyContent: 'center',
  },
  sweetSpot: {
    position: 'absolute',
    left: '35%',
    width: '30%',
    height: '100%',
    backgroundColor: 'rgba(74, 222, 128, 0.4)',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#4ADE80',
  },
  movingNeedle: {
    position: 'absolute',
    top: 4,
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: -12,
  },
  needleIcon: {
    fontSize: 18,
  },
  successFeedback: {
    color: '#4ADE80',
    fontWeight: '700',
    fontSize: 13,
    marginTop: spacing.xs,
  },
  failFeedback: {
    color: '#FF4D6D',
    fontWeight: '700',
    fontSize: 13,
    marginTop: spacing.xs,
  },
  actionRow: {
    marginTop: spacing.xs,
  },
  actionBtn: {
    width: '100%',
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
    marginVertical: spacing.xs,
    textAlign: 'center',
  },
  modalDesc: {
    color: 'rgba(255,255,255,0.8)',
    textAlign: 'center',
    fontSize: 13,
    lineHeight: 18,
  },
  vowBox: {
    backgroundColor: 'rgba(255, 117, 169, 0.15)',
    borderRadius: borderRadius.md,
    padding: spacing.sm,
    marginVertical: spacing.md,
    borderWidth: 1,
    borderColor: 'rgba(255, 117, 169, 0.4)',
  },
  vowHeader: {
    color: colors.light.primary,
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 2,
    textAlign: 'center',
  },
  vowBody: {
    color: '#FFF',
    fontStyle: 'italic',
    fontSize: 13,
    textAlign: 'center',
  },
  modalBtnRow: {
    flexDirection: 'row',
    gap: spacing.md,
    width: '100%',
    marginTop: spacing.sm,
  },
});
