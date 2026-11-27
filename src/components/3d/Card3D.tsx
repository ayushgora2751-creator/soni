import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  ViewStyle,
  Platform,
  TouchableOpacity,
} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import { borderRadius } from '../../theme/spacing';

interface Card3DProps {
  children: React.ReactNode;
  style?: ViewStyle | ViewStyle[];
  onPress?: () => void;
  depth?: number;
  glowColor?: string;
}

export const Card3D: React.FC<Card3DProps> = ({
  children,
  style,
  onPress,
  depth = 12,
  glowColor = 'rgba(255, 117, 169, 0.4)',
}) => {
  const rotateX = useSharedValue(0);
  const rotateY = useSharedValue(0);
  const scale = useSharedValue(1);

  const handlePointerMove = (e: any) => {
    if (Platform.OS !== 'web') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    rotateY.value = withSpring(((x - centerX) / centerX) * depth, { damping: 12 });
    rotateX.value = withSpring(-((y - centerY) / centerY) * depth, { damping: 12 });
    scale.value = withSpring(1.025, { damping: 12 });
  };

  const handlePointerLeave = () => {
    rotateX.value = withSpring(0, { damping: 15 });
    rotateY.value = withSpring(0, { damping: 15 });
    scale.value = withSpring(1, { damping: 15 });
  };

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { perspective: 1000 },
        { rotateX: `${rotateX.value}deg` },
        { rotateY: `${rotateY.value}deg` },
        { scale: scale.value },
      ],
    };
  });

  const content = (
    <Animated.View
      style={[
        styles.card3d,
        {
          shadowColor: glowColor,
        },
        style,
        animatedStyle,
      ]}
      // @ts-ignore Web pointer events
      onMouseMove={handlePointerMove}
      onMouseLeave={handlePointerLeave}
    >
      {children}
    </Animated.View>
  );

  if (onPress) {
    return (
      <TouchableOpacity activeOpacity={0.92} onPress={onPress}>
        {content}
      </TouchableOpacity>
    );
  }

  return content;
};

const styles = StyleSheet.create({
  card3d: {
    borderRadius: borderRadius.xl,
    backgroundColor: 'rgba(255, 255, 255, 0.88)',
    borderWidth: 1.5,
    borderColor: 'rgba(255, 255, 255, 0.65)',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.35,
    shadowRadius: 20,
    elevation: 8,
  },
});
