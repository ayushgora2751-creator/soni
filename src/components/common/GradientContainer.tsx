import React from 'react';
import { StyleSheet, View, ViewProps } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { gradients } from '../../theme/colors';

interface GradientContainerProps extends ViewProps {
  children: React.ReactNode;
  variant?: 'light' | 'dark' | 'sunset' | 'dreamy' | 'romantic';
  withSafeArea?: boolean;
}

export const GradientContainer: React.FC<GradientContainerProps> = ({
  children,
  variant = 'light',
  withSafeArea = true,
  style,
  ...props
}) => {
  const insets = useSafeAreaInsets();

  const getGradientColors = () => {
    switch (variant) {
      case 'dark':
        return ['#171020', '#251A36', '#171020'];
      case 'sunset':
        return gradients.sunset;
      case 'dreamy':
        return gradients.dreamy;
      case 'romantic':
        return gradients.romantic;
      default:
        return ['#FFF6FB', '#FFEDF5', '#FFF6FB'];
    }
  };

  return (
    <LinearGradient
      colors={getGradientColors() as unknown as [string, string, ...string[]]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={[
        styles.container,
        withSafeArea && { paddingTop: insets.top, paddingBottom: insets.bottom },
        style,
      ]}
      {...props}
    >
      <StatusBar style={variant === 'dark' ? 'light' : 'dark'} />
      {children}
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
