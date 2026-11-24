import React from 'react';
import { StyleSheet, View, Text, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { GradientContainer } from '../../components/common/GradientContainer';
import { Button } from '../../components/common/Button';
import { FloatingHearts } from '../../components/animations/FloatingHearts';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing } from '../../theme/spacing';
import { APP_CONFIG } from '../../constants/app';

const { width } = Dimensions.get('window');

export default function WelcomeScreen() {
  const router = useRouter();

  return (
    <GradientContainer variant="sunset">
      <FloatingHearts count={16} />

      <View style={styles.content}>
        <View style={styles.heroSection}>
          <View style={styles.iconCircle}>
            <Text style={styles.logoIcon}>💖</Text>
          </View>
          <Text style={[typography.h1, styles.title]}>{APP_CONFIG.name}</Text>
          <Text style={[typography.romantic, styles.tagline]}>
            {APP_CONFIG.tagline}
          </Text>
          <Text style={[typography.body, styles.subtitle]}>
            A private digital universe exclusively crafted for two hearts. Play, share, and grow closer every single day.
          </Text>
        </View>

        <View style={styles.buttonSection}>
          <Button
            title="Create Our Space"
            size="lg"
            onPress={() => router.push('/(auth)/signup')}
            style={styles.btn}
          />
          <Button
            title="I Already Have an Account"
            variant="outline"
            size="lg"
            onPress={() => router.push('/(auth)/login')}
            style={styles.btn}
          />
        </View>
      </View>
    </GradientContainer>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    paddingHorizontal: spacing.xl,
    justifyContent: 'space-between',
    paddingVertical: spacing.xxxl,
    maxWidth: 500,
    width: '100%',
    alignSelf: 'center',
  },
  heroSection: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconCircle: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xl,
    borderWidth: 2,
    borderColor: colors.light.accent,
  },
  logoIcon: {
    fontSize: 48,
  },
  title: {
    color: colors.light.text,
    textAlign: 'center',
    marginBottom: spacing.xs,
  },
  tagline: {
    color: colors.light.primaryDark,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  subtitle: {
    color: colors.light.textSecondary,
    textAlign: 'center',
    paddingHorizontal: spacing.md,
  },
  buttonSection: {
    gap: spacing.md,
  },
  btn: {
    width: '100%',
  },
});
