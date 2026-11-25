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

const FINISH_LINE = 100;

interface TriviaNitro {
  question: string;
  options: string[];
  correct: number;
}

const TRIVIA_QUESTIONS: TriviaNitro[] = [
  {
    question: 'Which sweet treat is universally known as the gift of romance?',
    options: ['Dark Chocolate', 'Sour Candy', 'Black Coffee'],
    correct: 0,
  },
  {
    question: 'What is the sweetest gesture before going to sleep?',
    options: ['Goodnight Kiss', 'Leaving on read', 'Checking work mail'],
    correct: 0,
  },
  {
    question: 'What represents unconditional commitment?',
    options: ['Pinky Promise', 'Eternal Hug', 'Love Ring'],
    correct: 2,
  },
];

export default function CoupleRaceScreen() {
  const router = useRouter();

  const [p1Progress, setP1Progress] = useState(0);
  const [p2Progress, setP2Progress] = useState(0);
  const [triviaOpen, setTriviaOpen] = useState(false);
  const [triviaFor, setTriviaFor] = useState<'p1' | 'p2'>('p1');
  const [currTrivia, setCurrTrivia] = useState(TRIVIA_QUESTIONS[0]);
  const [winner, setWinner] = useState<string | null>(null);

  // Check victory
  useEffect(() => {
    if (p1Progress >= FINISH_LINE && !winner) {
      setWinner('Partner 1 (💖)');
      try { Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success); } catch {}
    } else if (p2Progress >= FINISH_LINE && !winner) {
      setWinner('Partner 2 (💜)');
      try { Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success); } catch {}
    }
  }, [p1Progress, p2Progress, winner]);

  const tapBoostP1 = () => {
    if (winner) return;
    try { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); } catch {}
    setP1Progress(prev => {
      const next = prev + 3;
      if (next % 24 === 0 && next < 80) {
        setTriviaFor('p1');
        setCurrTrivia(TRIVIA_QUESTIONS[Math.floor(Math.random() * TRIVIA_QUESTIONS.length)]);
        setTriviaOpen(true);
      }
      return Math.min(FINISH_LINE, next);
    });
  };

  const tapBoostP2 = () => {
    if (winner) return;
    try { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); } catch {}
    setP2Progress(prev => {
      const next = prev + 3;
      if (next % 24 === 0 && next < 80) {
        setTriviaFor('p2');
        setCurrTrivia(TRIVIA_QUESTIONS[Math.floor(Math.random() * TRIVIA_QUESTIONS.length)]);
        setTriviaOpen(true);
      }
      return Math.min(FINISH_LINE, next);
    });
  };

  const answerTrivia = (idx: number) => {
    setTriviaOpen(false);
    if (idx === currTrivia.correct) {
      try { Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success); } catch {}
      if (triviaFor === 'p1') {
        setP1Progress(p => Math.min(FINISH_LINE, p + 15));
      } else {
        setP2Progress(p => Math.min(FINISH_LINE, p + 15));
      }
    } else {
      try { Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error); } catch {}
    }
  };

  const resetRace = () => {
    setP1Progress(0);
    setP2Progress(0);
    setWinner(null);
    setTriviaOpen(false);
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
            <Text style={[typography.h3, styles.title]}>Couple Race</Text>
            <Badge label="RACE TO LOVE CASTLE" variant="primary" />
          </View>
        </View>

        {/* Race Track Canvas */}
        <View style={styles.trackContainer}>
          {/* Finish Line Castle */}
          <View style={styles.castleContainer}>
            <Text style={styles.castleIcon}>🏰</Text>
            <Text style={styles.castleText}>Love Sanctuary</Text>
          </View>

          {/* Lane 1 */}
          <View style={styles.lane}>
            <Text style={styles.laneLabel}>Partner 1 (💖)</Text>
            <View style={styles.laneTrack}>
              <View style={[styles.runner, { left: `${p1Progress * 0.8}%` }]}>
                <Text style={styles.runnerIcon}>🏎️💨</Text>
              </View>
            </View>
          </View>

          {/* Lane 2 */}
          <View style={styles.lane}>
            <Text style={styles.laneLabel}>Partner 2 (💜)</Text>
            <View style={styles.laneTrack}>
              <View style={[styles.runner, { left: `${p2Progress * 0.8}%` }]}>
                <Text style={styles.runnerIcon}>🚀✨</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Speed / Progress Dashboard */}
        <GlassCard style={styles.dashCard}>
          <View style={styles.dashCol}>
            <Text style={[styles.dashName, { color: colors.light.primary }]}>Partner 1</Text>
            <Text style={styles.dashVal}>{p1Progress}%</Text>
          </View>
          <View style={styles.dashMid}>
            <Text style={styles.vsText}>⚡ VS ⚡</Text>
          </View>
          <View style={styles.dashCol}>
            <Text style={[styles.dashName, { color: '#B69CFF' }]}>Partner 2</Text>
            <Text style={styles.dashVal}>{p2Progress}%</Text>
          </View>
        </GlassCard>

        {/* Dual Fast Tap Controls */}
        <View style={styles.controlsRow}>
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={tapBoostP1}
            disabled={!!winner}
            style={[styles.tapButton, styles.p1Button]}
          >
            <Text style={styles.tapEmoji}>🔥</Text>
            <Text style={styles.tapTitle}>P1 BOOST TAP!</Text>
            <Text style={styles.tapSub}>Tap repeatedly!</Text>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.7}
            onPress={tapBoostP2}
            disabled={!!winner}
            style={[styles.tapButton, styles.p2Button]}
          >
            <Text style={styles.tapEmoji}>⚡</Text>
            <Text style={styles.tapTitle}>P2 BOOST TAP!</Text>
            <Text style={styles.tapSub}>Tap repeatedly!</Text>
          </TouchableOpacity>
        </View>

        {/* Trivia Turbo Question Modal */}
        <Modal visible={triviaOpen} transparent animationType="slide">
          <View style={styles.modalBg}>
            <GlassCard variant="glow" style={styles.modalCard}>
              <Text style={styles.modalEmoji}>🚀</Text>
              <Text style={[typography.h3, styles.modalTitle]}>
                TURBO NITRO QUESTION for {triviaFor === 'p1' ? 'Partner 1' : 'Partner 2'}!
              </Text>
              <Text style={styles.triviaText}>{currTrivia.question}</Text>

              <View style={styles.optCol}>
                {currTrivia.options.map((opt, i) => (
                  <TouchableOpacity
                    key={i}
                    style={styles.optBtn}
                    onPress={() => answerTrivia(i)}
                  >
                    <Text style={styles.optText}>{opt}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </GlassCard>
          </View>
        </Modal>

        {/* Victory Modal */}
        <Modal visible={!!winner} transparent animationType="fade">
          <View style={styles.modalBg}>
            <GlassCard variant="glow" style={styles.modalCard}>
              <Text style={styles.modalEmoji}>🏆</Text>
              <Text style={[typography.h2, styles.modalTitle]}>{winner} Wins!</Text>
              <Text style={styles.modalDesc}>
                What a thrilling couple derby! The winner receives one unconditional sweet wish from their partner!
              </Text>
              <View style={styles.rewardCard}>
                <Text style={styles.rewardLabel}>Winner's Prize Reward</Text>
                <Text style={styles.rewardText}>
                  "Redeemable for one 15-minute massage, forehead kisses, or breakfast in bed!"
                </Text>
              </View>
              <View style={styles.modalBtnRow}>
                <Button title="Race Again" onPress={resetRace} style={{ flex: 1 }} />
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
  trackContainer: {
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: 'rgba(255, 117, 169, 0.3)',
    marginBottom: spacing.sm,
  },
  castleContainer: {
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  castleIcon: {
    fontSize: 36,
  },
  castleText: {
    color: colors.light.primary,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1,
  },
  lane: {
    marginVertical: spacing.xs,
  },
  laneLabel: {
    color: '#FFF',
    fontSize: 11,
    fontWeight: '700',
    marginBottom: 4,
  },
  laneTrack: {
    height: 48,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: borderRadius.md,
    justifyContent: 'center',
    position: 'relative',
    overflow: 'hidden',
  },
  runner: {
    position: 'absolute',
  },
  runnerIcon: {
    fontSize: 26,
  },
  dashCard: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    marginBottom: spacing.md,
  },
  dashCol: {
    alignItems: 'center',
  },
  dashName: {
    fontSize: 12,
    fontWeight: '700',
  },
  dashVal: {
    fontSize: 24,
    fontWeight: '900',
    color: '#FFF',
    marginTop: 2,
  },
  dashMid: {
    alignItems: 'center',
  },
  vsText: {
    color: 'rgba(255,255,255,0.6)',
    fontWeight: '800',
    fontSize: 12,
  },
  controlsRow: {
    flexDirection: 'row',
    gap: spacing.md,
    flex: 1,
    maxHeight: 180,
  },
  tapButton: {
    flex: 1,
    borderRadius: borderRadius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.md,
    borderWidth: 2,
  },
  p1Button: {
    backgroundColor: 'rgba(255, 117, 169, 0.2)',
    borderColor: colors.light.primary,
  },
  p2Button: {
    backgroundColor: 'rgba(182, 156, 255, 0.2)',
    borderColor: '#B69CFF',
  },
  tapEmoji: {
    fontSize: 32,
    marginBottom: 4,
  },
  tapTitle: {
    color: '#FFF',
    fontSize: 13,
    fontWeight: '800',
  },
  tapSub: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 10,
    marginTop: 2,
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
    fontSize: 48,
  },
  modalTitle: {
    color: '#FFF',
    textAlign: 'center',
    marginVertical: spacing.xs,
  },
  triviaText: {
    color: '#FFF',
    fontSize: 14,
    textAlign: 'center',
    marginVertical: spacing.sm,
    lineHeight: 20,
  },
  optCol: {
    width: '100%',
    gap: spacing.xs,
    marginTop: spacing.xs,
  },
  optBtn: {
    backgroundColor: 'rgba(255,255,255,0.12)',
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: borderRadius.md,
    alignItems: 'center',
  },
  optText: {
    color: '#FFF',
    fontWeight: '700',
    fontSize: 13,
  },
  modalDesc: {
    color: 'rgba(255,255,255,0.8)',
    textAlign: 'center',
    fontSize: 13,
    marginVertical: spacing.xs,
  },
  rewardCard: {
    backgroundColor: 'rgba(255, 117, 169, 0.15)',
    borderRadius: borderRadius.md,
    padding: spacing.sm,
    marginVertical: spacing.md,
    borderWidth: 1,
    borderColor: 'rgba(255, 117, 169, 0.4)',
  },
  rewardLabel: {
    color: colors.light.primary,
    fontSize: 11,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 2,
  },
  rewardText: {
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
