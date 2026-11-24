import React from 'react';
import { StyleSheet, View, Text } from 'react-native';
import { Image } from 'expo-image';
import { colors } from '../../theme/colors';
import { borderRadius } from '../../theme/spacing';
import { shadows } from '../../theme/shadows';

interface AvatarProps {
  uri?: string | null;
  name?: string;
  size?: number;
  showBorder?: boolean;
  borderColor?: string;
}

export const Avatar: React.FC<AvatarProps> = ({
  uri,
  name = 'You',
  size = 56,
  showBorder = true,
  borderColor = colors.light.primary,
}) => {
  const initials = (name || 'Y')
    .split(' ')
    .map(p => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <View
      style={[
        styles.container,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          borderWidth: showBorder ? 2.5 : 0,
          borderColor,
        },
        shadows.sm,
      ]}
    >
      {uri ? (
        <Image
          source={{ uri }}
          style={[styles.image, { width: size - 4, height: size - 4, borderRadius: (size - 4) / 2 }]}
          contentFit="cover"
          transition={300}
        />
      ) : (
        <View
          style={[
            styles.fallback,
            {
              width: size - 4,
              height: size - 4,
              borderRadius: (size - 4) / 2,
              backgroundColor: colors.light.accent,
            },
          ]}
        >
          <Text style={[styles.initials, { fontSize: size * 0.38 }]}>{initials}</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
  image: {
    backgroundColor: '#F0E6F6',
  },
  fallback: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  initials: {
    fontWeight: '700',
    color: colors.light.primaryDark,
  },
});
