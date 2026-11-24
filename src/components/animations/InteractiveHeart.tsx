import React, { useState } from 'react';
import { StyleSheet, TouchableOpacity, Text, View } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { shadows } from '../../theme/shadows';

const ROMANTIC_MESSAGES = [
  'Every beat belongs to you.',
  'Thinking of you right now 💕',
  'You make my heart smile!',
  'Love you to the stars and back ✨',
  'My favorite person in the world.',
  'Two hearts, one little universe.',
  'Always better together ❤️',
];

interface InteractiveHeartProps {
  onTap?: () => void;
}

export const InteractiveHeart: React.FC<InteractiveHeartProps> = ({ onTap }) => {
  const scale = useSharedValue(1);
  const [message, setMessage] = useState('');
  const [showBubble, setShowBubble] = useState(false);

  const handlePress = () => {
    try {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    } catch {}

    scale.value = withSequence(
      withSpring(1.35, { damping: 4, stiffness: 200 }),
      withSpring(1, { damping: 6, stiffness: 150 })
    );

    const randomMsg =
      ROMANTIC_MESSAGES[Math.floor(Math.random() * ROMANTIC_MESSAGES.length)];
    setMessage(randomMsg);
    setShowBubble(true);

    onTap?.();

    setTimeout(() => {
      setShowBubble(false);
    }, 2800);
  };

  const heartStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <View style={styles.container}>
      {showBubble && (
        <View style={[styles.bubble, shadows.sm]}>
          <Text style={[typography.caption, styles.bubbleText]}>{message}</Text>
        </View>
      )}

      <TouchableOpacity
        activeOpacity={0.8}
        onPress={handlePress}
        style={styles.touchArea}
      >
        <Animated.View style={[styles.heartCircle, shadows.glow, heartStyle]}>
          <Text style={styles.heartIcon}>💖</Text>
        </Animated.View>
      </TouchableOpacity>
      <Text style={[typography.caption, styles.hintText]}>
        Tap to send love
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 12,
  },
  touchArea: {
    padding: 8,
  },
  heartCircle: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: colors.light.accent,
  },
  heartIcon: {
    fontSize: 34,
  },
  bubble: {
    backgroundColor: colors.light.surface,
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.light.accent,
    marginBottom: 8,
  },
  bubbleText: {
    color: colors.light.primaryDark,
    fontWeight: '600',
    textAlign: 'center',
  },
  hintText: {
    color: colors.light.textSecondary,
    marginTop: 4,
  },
});
