import React from 'react';
import { StyleSheet, View, Text, ViewProps } from 'react-native';
import { colors } from '../../theme/colors';
import { borderRadius, spacing } from '../../theme/spacing';
import { typography } from '../../theme/typography';

interface BadgeProps extends ViewProps {
  label: string;
  variant?: 'primary' | 'lavender' | 'success' | 'warning';
}

export const Badge: React.FC<BadgeProps> = ({
  label,
  variant = 'primary',
  style,
  ...props
}) => {
  const getColors = () => {
    switch (variant) {
      case 'lavender':
        return { bg: colors.light.surfaceSecondary, text: colors.light.purple };
      case 'success':
        return { bg: colors.light.successLight, text: colors.light.success };
      case 'warning':
        return { bg: colors.light.warningLight, text: colors.light.warning };
      default:
        return { bg: colors.light.accent, text: colors.light.primaryDark };
    }
  };

  const { bg, text } = getColors();

  return (
    <View style={[styles.badge, { backgroundColor: bg }, style]} {...props}>
      <Text style={[typography.overline, { color: text }]}>{label}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xxs + 1,
    borderRadius: borderRadius.round,
    alignSelf: 'flex-start',
  },
});
