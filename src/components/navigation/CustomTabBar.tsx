import React from 'react';
import { StyleSheet, View, TouchableOpacity, Text, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import { colors } from '../../theme/colors';
import { borderRadius, spacing } from '../../theme/spacing';
import { shadows } from '../../theme/shadows';

const TAB_ICONS: Record<string, { icon: string; label: string }> = {
  index: { icon: '🏠', label: 'Our Space' },
  games: { icon: '🎮', label: 'Games' },
  memories: { icon: '📸', label: 'Memories' },
  'love-corner': { icon: '💌', label: 'Love Corner' },
  profile: { icon: '👤', label: 'Profile' },
};

export const CustomTabBar: React.FC<any> = ({
  state,
  descriptors,
  navigation,
}) => {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.outerContainer,
        { paddingBottom: Math.max(insets.bottom, 12) },
      ]}
    >
      <View style={[styles.bar, shadows.lg]}>
        {state.routes.map((route: any, index: number) => {
          const { options } = descriptors[route.key];
          const isFocused = state.index === index;
          const meta = TAB_ICONS[route.name] || { icon: '✨', label: route.name };

          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });

            if (!isFocused && !event.defaultPrevented) {
              try {
                Haptics.selectionAsync();
              } catch {}
              navigation.navigate(route.name);
            }
          };

          return (
            <TouchableOpacity
              key={route.key}
              accessibilityRole="button"
              accessibilityState={isFocused ? { selected: true } : {}}
              accessibilityLabel={options.tabBarAccessibilityLabel}
              onPress={onPress}
              style={[styles.tabButton, isFocused && styles.tabButtonActive]}
              activeOpacity={0.7}
            >
              <Text style={[styles.icon, isFocused && styles.iconActive]}>
                {meta.icon}
              </Text>
              <Text
                style={[
                  styles.label,
                  {
                    color: isFocused
                      ? colors.light.primaryDark
                      : colors.light.textTertiary,
                    fontWeight: isFocused ? '700' : '500',
                  },
                ]}
              >
                {meta.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  outerContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: spacing.lg,
    alignItems: 'center',
    backgroundColor: 'transparent',
    pointerEvents: 'box-none',
  },
  bar: {
    flexDirection: 'row',
    backgroundColor: colors.light.tabBar,
    borderRadius: borderRadius.xxl,
    borderWidth: 1,
    borderColor: colors.light.glassBorder,
    paddingVertical: spacing.xs + 2,
    paddingHorizontal: spacing.sm,
    width: '100%',
    maxWidth: 500,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  tabButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 4,
    borderRadius: borderRadius.lg,
  },
  tabButtonActive: {
    backgroundColor: colors.light.surfaceSecondary,
  },
  icon: {
    fontSize: 22,
    marginBottom: 2,
  },
  iconActive: {
    transform: [{ scale: 1.1 }],
  },
  label: {
    fontSize: 10,
  },
});
