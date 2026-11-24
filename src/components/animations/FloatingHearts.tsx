import React, { useEffect, useState } from 'react';
import { StyleSheet, View, Dimensions } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  withDelay,
  Easing,
} from 'react-native-reanimated';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

interface HeartParticle {
  id: number;
  x: number;
  size: number;
  duration: number;
  delay: number;
  opacity: number;
  emoji: string;
}

const HEART_EMOJIS = ['💖', '💕', '✨', '🌸', '💜', '🤍'];

const SingleFloatingHeart: React.FC<{ particle: HeartParticle }> = ({ particle }) => {
  const translateY = useSharedValue(SCREEN_HEIGHT + 20);
  const translateX = useSharedValue(particle.x);
  const opacity = useSharedValue(particle.opacity);

  useEffect(() => {
    translateY.value = withDelay(
      particle.delay,
      withRepeat(
        withTiming(-50, {
          duration: particle.duration,
          easing: Easing.linear,
        }),
        -1,
        false
      )
    );

    translateX.value = withDelay(
      particle.delay,
      withRepeat(
        withTiming(particle.x + (Math.random() * 60 - 30), {
          duration: particle.duration / 2,
          easing: Easing.inOut(Easing.quad),
        }),
        -1,
        true
      )
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateY: translateY.value },
      { translateX: translateX.value },
    ],
    opacity: opacity.value,
  }));

  return (
    <Animated.Text
      style={[
        styles.heart,
        { fontSize: particle.size },
        animatedStyle,
      ]}
    >
      {particle.emoji}
    </Animated.Text>
  );
};

export const FloatingHearts: React.FC<{ count?: number }> = ({ count = 12 }) => {
  const [particles, setParticles] = useState<HeartParticle[]>([]);

  useEffect(() => {
    const list: HeartParticle[] = [];
    for (let i = 0; i < count; i++) {
      list.push({
        id: i,
        x: Math.random() * (SCREEN_WIDTH - 40) + 20,
        size: Math.floor(Math.random() * 16) + 14,
        duration: Math.floor(Math.random() * 7000) + 6000,
        delay: Math.floor(Math.random() * 5000),
        opacity: Math.random() * 0.4 + 0.25,
        emoji: HEART_EMOJIS[Math.floor(Math.random() * HEART_EMOJIS.length)],
      });
    }
    setParticles(list);
  }, [count]);

  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      {particles.map(p => (
        <SingleFloatingHeart key={p.id} particle={p} />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  heart: {
    position: 'absolute',
  },
});
