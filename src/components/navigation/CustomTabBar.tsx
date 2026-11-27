import React from 'react';
import { StyleSheet, View, TouchableOpacity, Text } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { colors } from '../../theme/colors';
import { borderRadius, spacing } from '../../theme/spacing';
import { shadows } from '../../theme/shadows';

const TAB_ICONS: Record<string, { icon: string; label: string }> = {
  index: { icon: '🏠', label: 'Space' },
  chat: { icon: '💬', label: 'Chat' },
  games: { icon: '🎮', label: 'Games' },
  memories: { icon: '📸', label: 'Memories' },
  'love-corner': { icon: '💌', label: 'Corner' },
  profile: { icon: '👤', label: 'Profile' },
};

export const CustomTabBar: React.FC<any> = ({
  state,
  descriptors,
  navigation,
}) => {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  if (!state || !state.routes || !descriptors) {
    return null;
  }

  return (
    <View
      style={[
        styles.outerContainer,
        { paddingBottom: Math.max(insets.bottom, 10) },
      ]}
    >
      <View style={[styles.bar, shadows.lg]}>
        {state.routes.map((route: any, index: number) => {
          const descriptor = descriptors[route.key];
          const options = descriptor?.options || {};
          const isFocused = state.index === index;
          const meta = TAB_ICONS[route.name] || { icon: '✨', label: route.name };
          const isChat = route.name === 'chat';

          const onPress = () => {
            let defaultPrevented = false;
            if (navigation && typeof navigation.emit === 'function') {
              const event = navigation.emit({
                type: 'tabPress',
                target: route.key,
                canPreventDefault: true,
              });
              defaultPrevented = event?.defaultPrevented || false;
            }

            if (!isFocused && !defaultPrevented) {
              try {
                Haptics.selectionAsync();
              } catch {}

              if (navigation && typeof navigation.navigate === 'function') {
                navigation.navigate(route.name);
              } else {
                const targetPath = route.name === 'index' ? '/(tabs)' : `/(tabs)/${route.name}`;
                router.push(targetPath as any);
              }
            }
          };

          return (
            <TouchableOpacity
              key={route.key}
              accessibilityRole="button"
              accessibilityState={isFocused ? { selected: true } : {}}
              accessibilityLabel={options.tabBarAccessibilityLabel}
              onPress={onPress}
              style={[
                styles.tabButton,
                isFocused && styles.tabButtonActive,
                isChat && styles.chatHighlight,
              ]}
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
                numberOfLines={1}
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
    paddingHorizontal: spacing.md,
    alignItems: 'center',
    backgroundColor: 'transparent',
    pointerEvents: 'box-none',
  },
  bar: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255, 255, 255, 0.94)',
    borderRadius: borderRadius.xxl,
    borderWidth: 1,
    borderColor: 'rgba(255, 117, 169, 0.35)',
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.xs,
    width: '100%',
    maxWidth: 500,
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  tabButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 4,
    borderRadius: borderRadius.md,
  },
  tabButtonActive: {
    backgroundColor: 'rgba(255, 117, 169, 0.18)',
  },
  chatHighlight: {
    // subtle romantic glow for messaging-first priority
  },
  icon: {
    fontSize: 20,
    marginBottom: 2,
  },
  iconActive: {
    transform: [{ scale: 1.15 }],
  },
  label: {
    fontSize: 9,
  },
});
