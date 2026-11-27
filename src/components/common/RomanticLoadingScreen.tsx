import React, { useEffect, useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  Dimensions,
  TouchableOpacity,
  Platform,
} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withSequence,
  withTiming,
  withSpring,
  Easing,
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import { FloatingHearts } from '../animations/FloatingHearts';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing, borderRadius } from '../../theme/spacing';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const ROMANTIC_WHISPERS = [
  'Your baby is waiting for you... 💕',
  'Counting every heartbeat until we connect... ✨',
  'Your smile lights up my entire world... 🌸',
  'Two hearts, one private universe... 💫',
  'Holding your hand across any distance... 🫂',
  'Preparing your romantic sanctuary... 💖',
];

interface RomanticLoadingScreenProps {
  onFinish?: () => void;
  minDurationMs?: number;
  customTitle?: string;
}

export const RomanticLoadingScreen: React.FC<RomanticLoadingScreenProps> = ({
  onFinish,
  minDurationMs = 2400,
  customTitle,
}) => {
  const [whisperIdx, setWhisperIdx] = useState(0);
  const [progress, setProgress] = useState(15);

  // Reanimated 3D Heartbeat & Glow Ring Shared Values
  const heartScale = useSharedValue(1);
  const heartRotate = useSharedValue(0);
  const ring1Scale = useSharedValue(1);
  const ring1Opacity = useSharedValue(0.7);
  const ring2Scale = useSharedValue(1);
  const ring2Opacity = useSharedValue(0.5);

  useEffect(() => {
    // 3D Heartbeat pulse animation
    heartScale.value = withRepeat(
      withSequence(
        withSpring(1.28, { damping: 4, stiffness: 220 }),
        withSpring(0.96, { damping: 6, stiffness: 180 }),
        withSpring(1.15, { damping: 5, stiffness: 200 }),
        withTiming(1, { duration: 400, easing: Easing.inOut(Easing.ease) })
      ),
      -1,
      true
    );

    // Subtle 3D tilt rotation
    heartRotate.value = withRepeat(
      withSequence(
        withTiming(-6, { duration: 1200, easing: Easing.inOut(Easing.sin) }),
        withTiming(6, { duration: 1200, easing: Easing.inOut(Easing.sin) })
      ),
      -1,
      true
    );

    // Expanding glowing wave rings
    ring1Scale.value = withRepeat(
      withTiming(2.2, { duration: 1800, easing: Easing.out(Easing.ease) }),
      -1,
      false
    );
    ring1Opacity.value = withRepeat(
      withTiming(0, { duration: 1800, easing: Easing.out(Easing.ease) }),
      -1,
      false
    );

    ring2Scale.value = withRepeat(
      withSequence(
        withTiming(1, { duration: 400 }),
        withTiming(2.6, { duration: 1800, easing: Easing.out(Easing.ease) })
      ),
      -1,
      false
    );
    ring2Opacity.value = withRepeat(
      withSequence(
        withTiming(0.6, { duration: 400 }),
        withTiming(0, { duration: 1800, easing: Easing.out(Easing.ease) })
      ),
      -1,
      false
    );

    // Cycle sweet whispers
    const whisperInterval = setInterval(() => {
      setWhisperIdx((prev) => (prev + 1) % ROMANTIC_WHISPERS.length);
      try {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      } catch {}
    }, 1800);

    // Progress bar tick
    const progressInterval = setInterval(() => {
      setProgress((p) => {
        if (p >= 98) {
          clearInterval(progressInterval);
          return 100;
        }
        return p + Math.floor(Math.random() * 15) + 8;
      });
    }, 280);

    // Finish callback after minimum duration
    const timer = setTimeout(() => {
      if (onFinish) onFinish();
    }, minDurationMs);

    return () => {
      clearInterval(whisperInterval);
      clearInterval(progressInterval);
      clearTimeout(timer);
    };
  }, []);

  const animatedHeartStyle = useAnimatedStyle(() => ({
    transform: [
      { scale: heartScale.value },
      { rotateZ: `${heartRotate.value}deg` },
    ],
  }));

  const animatedRing1Style = useAnimatedStyle(() => ({
    transform: [{ scale: ring1Scale.value }],
    opacity: ring1Opacity.value,
  }));

  const animatedRing2Style = useAnimatedStyle(() => ({
    transform: [{ scale: ring2Scale.value }],
    opacity: ring2Opacity.value,
  }));

  return (
    <LinearGradient
      colors={['#171026', '#311A48', '#5E2258', '#171026']}
      locations={[0, 0.35, 0.75, 1]}
      style={styles.container}
    >
      <FloatingHearts count={18} />

      <View style={styles.centerStage}>
        {/* Glowing 3D Concentric Expanding Rings */}
        <Animated.View style={[styles.glowRing, styles.glowRing1, animatedRing1Style]} />
        <Animated.View style={[styles.glowRing, styles.glowRing2, animatedRing2Style]} />

        {/* 3D Pulsating Beating Heart */}
        <Animated.View style={[styles.heartOrb, animatedHeartStyle]}>
          <LinearGradient
            colors={['#FF8AB6', '#E94D91', '#853272']}
            style={styles.heartGradient}
          >
            <Text style={styles.heart3DText}>💖</Text>
          </LinearGradient>
        </Animated.View>

        {/* Romantic Main Title */}
        <View style={styles.textContainer}>
          <Text style={styles.babyWaitingTitle}>
            {customTitle || '"Your baby is waiting..."'}
          </Text>
          <Text style={styles.subtext}>
            {ROMANTIC_WHISPERS[whisperIdx]}
          </Text>
        </View>

        {/* Progress Bar & Pulse Indicator */}
        <View style={styles.progressContainer}>
          <View style={styles.progressTrack}>
            <LinearGradient
              colors={['#FF75A9', '#B69CFF', '#FFF']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={[styles.progressBar, { width: `${Math.min(100, progress)}%` }]}
            />
          </View>
          <Text style={styles.progressPercent}>{Math.min(100, progress)}%</Text>
        </View>

        {/* Skip / Enter Directly Button */}
        {onFinish && (
          <TouchableOpacity
            style={styles.enterDirectlyBtn}
            onPress={onFinish}
            activeOpacity={0.75}
          >
            <Text style={styles.enterDirectlyText}>Enter Our Universe ➔</Text>
          </TouchableOpacity>
        )}
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    overflow: 'hidden',
  },
  centerStage: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    paddingHorizontal: spacing.lg,
  },
  glowRing: {
    position: 'absolute',
    width: 140,
    height: 140,
    borderRadius: 70,
    borderWidth: 2,
    borderColor: 'rgba(255, 117, 169, 0.75)',
  },
  glowRing1: {
    borderColor: 'rgba(255, 117, 169, 0.8)',
  },
  glowRing2: {
    borderColor: 'rgba(182, 156, 255, 0.7)',
  },
  heartOrb: {
    width: 104,
    height: 104,
    borderRadius: 52,
    shadowColor: '#FF75A9',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.85,
    shadowRadius: 28,
    elevation: 16,
    marginBottom: spacing.xl,
  },
  heartGradient: {
    flex: 1,
    borderRadius: 52,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.6)',
  },
  heart3DText: {
    fontSize: 54,
  },
  textContainer: {
    alignItems: 'center',
    marginVertical: spacing.md,
  },
  babyWaitingTitle: {
    fontSize: 26,
    fontWeight: '900',
    color: '#FFFFFF',
    textAlign: 'center',
    letterSpacing: 0.5,
    textShadowColor: 'rgba(255, 117, 169, 0.8)',
    textShadowOffset: { width: 0, height: 3 },
    textShadowRadius: 16,
  },
  subtext: {
    fontSize: 14,
    fontStyle: 'italic',
    color: 'rgba(255, 213, 229, 0.9)',
    textAlign: 'center',
    marginTop: 8,
    minHeight: 24,
    lineHeight: 20,
  },
  progressContainer: {
    width: Math.min(SCREEN_WIDTH * 0.7, 280),
    alignItems: 'center',
    marginTop: spacing.lg,
  },
  progressTrack: {
    width: '100%',
    height: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    borderRadius: 3,
  },
  progressPercent: {
    color: 'rgba(255, 255, 255, 0.65)',
    fontSize: 11,
    fontWeight: '700',
    marginTop: 6,
  },
  enterDirectlyBtn: {
    marginTop: spacing.xl,
    paddingVertical: 10,
    paddingHorizontal: spacing.lg,
    backgroundColor: 'rgba(255, 117, 169, 0.22)',
    borderRadius: borderRadius.round,
    borderWidth: 1.5,
    borderColor: 'rgba(255, 117, 169, 0.6)',
  },
  enterDirectlyText: {
    color: '#FFF',
    fontSize: 13,
    fontWeight: '800',
  },
});
