import React from 'react';
import { StyleSheet, View, ViewProps, Platform } from 'react-native';
import { colors } from '../../theme/colors';
import { borderRadius, spacing } from '../../theme/spacing';
import { shadows } from '../../theme/shadows';

interface GlassCardProps extends ViewProps {
  children: React.ReactNode;
  variant?: 'default' | 'glow' | 'accent';
  isDark?: boolean;
}

export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  variant = 'default',
  isDark = false,
  style,
  ...props
}) => {
  const theme = isDark ? colors.dark : colors.light;

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: theme.card,
          borderColor: variant === 'accent' ? colors.light.primary : theme.border,
        },
        variant === 'glow' ? shadows.glow : shadows.md,
        style,
      ]}
      {...props}
    >
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: borderRadius.xl,
    padding: spacing.lg,
    borderWidth: 1,
    overflow: 'hidden',
  },
});
