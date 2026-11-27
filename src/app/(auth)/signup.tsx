import React, { useState } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { GradientContainer } from '../../components/common/GradientContainer';
import { GlassCard } from '../../components/common/GlassCard';
import { Input } from '../../components/common/Input';
import { Button } from '../../components/common/Button';
import { FloatingHearts } from '../../components/animations/FloatingHearts';
import { useAuth } from '../../features/auth/providers/AuthProvider';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing, borderRadius } from '../../theme/spacing';

export default function SignUpScreen() {
  const router = useRouter();
  const { signUp } = useAuth();
  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSignUp = async () => {
    if (!displayName.trim() || !email.trim() || !password) {
      setError('Please fill in all required fields');
      try { Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning); } catch {}
      return;
    }
    if (password.length < 6) {
      setError('Password should be at least 6 characters');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    setError('');
    setLoading(true);
    const res = await signUp(email, password, displayName);
    setLoading(false);
    if (res.error) {
      setError(res.error);
      try { Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error); } catch {}
    } else {
      try { Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success); } catch {}
      // Route directly to pairing and bonding screen!
      router.push('/(auth)/couple-connect');
    }
  };

  return (
    <GradientContainer variant="sunset">
      <FloatingHearts count={12} />

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.container}>
          <View style={styles.header}>
            <View style={styles.logoBadge}>
              <Text style={styles.logoEmoji}>✨💍✨</Text>
            </View>
            <Text style={[typography.h2, styles.title]}>Create Your Account</Text>
            <Text style={[typography.body, styles.subtitle]}>
              Step 1 of 2: Create your account, then generate your Couple Pairing Code!
            </Text>
          </View>

          <GlassCard style={styles.card} variant="glow">
            <Input
              label="Your Name / Nickname"
              placeholder="e.g. Alex"
              value={displayName}
              onChangeText={setDisplayName}
            />

            <Input
              label="Email Address"
              placeholder="alex@twohearts.love"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />

            <Input
              label="Password"
              placeholder="••••••••"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
            />

            <Input
              label="Confirm Password"
              placeholder="••••••••"
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              secureTextEntry
            />

            {error ? (
              <View style={styles.errorBox}>
                <Text style={styles.errorText}>{error}</Text>
              </View>
            ) : null}

            <Button
              title="Continue to Couple Pairing Code ➔"
              onPress={handleSignUp}
              loading={loading}
              style={styles.submitBtn}
            />
          </GlassCard>

          <View style={styles.footer}>
            <Text style={[typography.bodySmall, { color: colors.light.textSecondary }]}>
              Already have an account?{' '}
            </Text>
            <TouchableOpacity onPress={() => router.push('/(auth)/login')}>
              <Text style={[typography.bodySmall, styles.linkText]}>Sign In</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </GradientContainer>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingVertical: spacing.xl,
  },
  container: {
    paddingHorizontal: spacing.lg,
    maxWidth: 480,
    width: '100%',
    alignSelf: 'center',
  },
  header: {
    marginBottom: spacing.xl,
    alignItems: 'center',
  },
  logoBadge: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
    shadowColor: colors.light.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 4,
  },
  logoEmoji: {
    fontSize: 26,
  },
  title: {
    color: colors.light.text,
    textAlign: 'center',
  },
  subtitle: {
    color: colors.light.textSecondary,
    textAlign: 'center',
    marginTop: spacing.xs,
    paddingHorizontal: spacing.md,
  },
  card: {
    padding: spacing.xl,
    backgroundColor: 'rgba(255, 255, 255, 0.92)',
  },
  submitBtn: {
    marginTop: spacing.md,
  },
  errorBox: {
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
    borderRadius: borderRadius.md,
    padding: spacing.sm,
    marginVertical: spacing.xs,
  },
  errorText: {
    color: colors.light.error,
    fontSize: 13,
    textAlign: 'center',
    fontWeight: '600',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: spacing.xl,
  },
  linkText: {
    color: colors.light.primaryDark,
    fontWeight: '800',
  },
});
