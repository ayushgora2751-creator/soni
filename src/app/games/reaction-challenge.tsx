import React, { useState, useRef } from 'react';
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { GradientContainer } from '../../components/common/GradientContainer';
import { GlassCard } from '../../components/common/GlassCard';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing, borderRadius } from '../../theme/spacing';

type Phase = 'waiting' | 'ready' | 'go' | 'early' | 'done';

export default function ReactionChallengeScreen() {
  const router = useRouter();
  const [phase, setPhase] = useState<Phase>('waiting');
  const [reactionTime, setReactionTime] = useState<number | null>(null);
  const startTimeRef = useRef<number>(0);
  const timeoutRef = useRef<any>(null);

  const startTest = () => {
    setPhase('ready');
    setReactionTime(null);

    const randomDelay = Math.floor(Math.random() * 2500) + 1500;
    timeoutRef.current = setTimeout(() => {
      startTimeRef.current = Date.now();
      setPhase('go');
      try { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy); } catch {}
    }, randomDelay);
  };

  const handleScreenTap = () => {
    if (phase === 'ready') {
      clearTimeout(timeoutRef.current);
      setPhase('early');
      try { Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error); } catch {}
    } else if (phase === 'go') {
      const elapsed = Date.now() - startTimeRef.current;
      setReactionTime(elapsed);
      setPhase('done');
      try { Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success); } catch {}
    }
  };

  return (
    <GradientContainer variant="light">
      <View style={styles.container}>
        <View style={styles.topBar}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <Text style={styles.backBtnText}>‹ Back</Text>
          </TouchableOpacity>
          <Text style={[typography.h3, styles.title]}>Reaction Challenge</Text>
          <Badge label="SPEED TEST" variant="primary" />
        </View>

        {/* Big Tap Arena */}
        <TouchableOpacity
          activeOpacity={1}
          onPress={handleScreenTap}
          style={[
            styles.arena,
            phase === 'ready' && styles.arenaReady,
            phase === 'go' && styles.arenaGo,
            phase === 'early' && styles.arenaEarly,
          ]}
        >
          {phase === 'waiting' && (
            <View style={styles.centerContent}>
              <Text style={styles.iconEmoji}>⚡</Text>
              <Text style={[typography.h2, styles.arenaTitle]}>Test Your Reflexes</Text>
              <Text style={[typography.body, styles.arenaSub]}>
                When the screen turns GREEN, tap as lightning fast as you can!
              </Text>
              <Button title="Start Round" onPress={startTest} style={{ marginTop: spacing.lg }} />
            </View>
          )}

          {phase === 'ready' && (
            <View style={styles.centerContent}>
              <Text style={styles.iconEmoji}>🔴</Text>
              <Text style={[typography.h1, styles.arenaTitle]}>WAIT FOR GREEN...</Text>
              <Text style={[typography.body, styles.arenaSub]}>Hold your finger steady!</Text>
            </View>
          )}

          {phase === 'go' && (
            <View style={styles.centerContent}>
              <Text style={styles.iconEmoji}>🟢</Text>
              <Text style={[typography.h1, styles.arenaTitle]}>TAP NOW!</Text>
            </View>
          )}

          {phase === 'early' && (
            <View style={styles.centerContent}>
              <Text style={styles.iconEmoji}>⚠️</Text>
              <Text style={[typography.h2, styles.arenaTitle]}>Too Early!</Text>
              <Text style={[typography.body, styles.arenaSub]}>You tapped before it turned green.</Text>
              <Button title="Try Again" onPress={startTest} style={{ marginTop: spacing.lg }} />
            </View>
          )}

          {phase === 'done' && (
            <View style={styles.centerContent}>
              <Text style={styles.iconEmoji}>⚡🏆</Text>
              <Text style={[typography.h1, styles.timeText]}>{reactionTime} ms</Text>
              <Text style={[typography.h3, styles.arenaTitle]}>Lightning Speed!</Text>
              <Button title="Try Again" onPress={startTest} style={{ marginTop: spacing.lg }} />
            </View>
          )}
        </TouchableOpacity>
      </View>
    </GradientContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.xxl,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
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
  arena: {
    flex: 1,
    borderRadius: borderRadius.xxl,
    backgroundColor: colors.light.surfaceSecondary,
    borderWidth: 2,
    borderColor: colors.light.border,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xl,
  },
  arenaReady: {
    backgroundColor: '#FF4757',
  },
  arenaGo: {
    backgroundColor: '#2ED573',
  },
  arenaEarly: {
    backgroundColor: '#FFA502',
  },
  centerContent: {
    alignItems: 'center',
  },
  iconEmoji: {
    fontSize: 54,
    marginBottom: spacing.md,
  },
  arenaTitle: {
    color: colors.light.text,
    textAlign: 'center',
  },
  arenaSub: {
    color: colors.light.textSecondary,
    textAlign: 'center',
    marginTop: spacing.xs,
  },
  timeText: {
    color: colors.light.primaryDark,
    fontSize: 48,
    fontWeight: '800',
    marginVertical: spacing.xs,
  },
});
