import React, { useState } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, ScrollView, Platform } from 'react-native';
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

export default function LoginScreen() {
  const router = useRouter();
  const { signIn } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      setError('Please fill in both email and password');
      try { Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning); } catch {}
      return;
    }
    setError('');
    setLoading(true);
    const res = await signIn(email, password);
    setLoading(false);
    if (res.error) {
      setError(res.error);
      try { Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error); } catch {}
    } else {
      try { Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success); } catch {}
      router.replace('/(tabs)');
    }
  };

  const handleDemoLogin = async (asPartner = false) => {
    try { Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success); } catch {}
    setLoading(true);
    const demoEmail = asPartner ? 'jordan@twohearts.love' : 'alex@twohearts.love';
    await signIn(demoEmail, 'password123');
    setLoading(false);
    router.replace('/(tabs)');
  };

  return (
    <GradientContainer variant="sunset">
      <FloatingHearts count={10} />

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.container}>
          {/* Header */}
          <View style={styles.header}>
            <View style={styles.logoBadge}>
              <Text style={styles.logoEmoji}>💖</Text>
            </View>
            <Text style={[typography.h2, styles.title]}>Welcome Back</Text>
            <Text style={[typography.body, styles.subtitle]}>
              Enter your private digital sanctuary for two 💕
            </Text>
          </View>

          {/* Form Card */}
          <GlassCard style={styles.card} variant="glow">
            <Input
              label="Email Address"
              placeholder="alex@twohearts.love"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />

            <View style={{ position: 'relative' }}>
              <Input
                label="Password"
                placeholder="••••••••"
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
              />
              <TouchableOpacity
                onPress={() => setShowPassword(!showPassword)}
                style={styles.eyeToggle}
              >
                <Text style={styles.eyeText}>{showPassword ? '👁️' : '🙈'}</Text>
              </TouchableOpacity>
            </View>

            {error ? (
              <View style={styles.errorBox}>
                <Text style={styles.errorText}>{error}</Text>
              </View>
            ) : null}

            <Button
              title="Sign In to Our Space"
              onPress={handleLogin}
              loading={loading}
              style={styles.submitBtn}
            />

            <View style={styles.orDivider}>
              <View style={styles.line} />
              <Text style={styles.orText}>OR INSTANT DEMO</Text>
              <View style={styles.line} />
            </View>

            {/* Quick Demo Logins for Instant Live Testing */}
            <View style={styles.demoButtonsRow}>
              <Button
                title="✨ Login as Alex"
                variant="outline"
                size="sm"
                onPress={() => handleDemoLogin(false)}
                style={{ flex: 1 }}
              />
              <Button
                title="💜 Login as Jordan"
                variant="outline"
                size="sm"
                onPress={() => handleDemoLogin(true)}
                style={{ flex: 1 }}
              />
            </View>
          </GlassCard>

          {/* Navigation Links */}
          <View style={styles.footer}>
            <Text style={[typography.bodySmall, { color: colors.light.textSecondary }]}>
              Don't have an account yet?{' '}
            </Text>
            <TouchableOpacity onPress={() => router.push('/(auth)/signup')}>
              <Text style={[typography.bodySmall, styles.linkText]}>Create Account</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={styles.connectLink}
            onPress={() => router.push('/(auth)/couple-connect')}
          >
            <Text style={styles.connectLinkText}>
              Have an invitation code? Pair Hearts Now ➔
            </Text>
          </TouchableOpacity>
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
    fontSize: 32,
  },
  title: {
    color: colors.light.text,
    textAlign: 'center',
  },
  subtitle: {
    color: colors.light.textSecondary,
    textAlign: 'center',
    marginTop: spacing.xs,
  },
  card: {
    padding: spacing.xl,
    backgroundColor: 'rgba(255, 255, 255, 0.92)',
  },
  eyeToggle: {
    position: 'absolute',
    right: 12,
    top: 36,
    padding: 6,
  },
  eyeText: {
    fontSize: 16,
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
  orDivider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: spacing.md,
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: 'rgba(0,0,0,0.1)',
  },
  orText: {
    color: colors.light.textTertiary,
    fontSize: 10,
    fontWeight: '800',
    marginHorizontal: spacing.sm,
    letterSpacing: 1,
  },
  demoButtonsRow: {
    flexDirection: 'row',
    gap: spacing.sm,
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
  connectLink: {
    alignItems: 'center',
    marginTop: spacing.md,
  },
  connectLinkText: {
    color: colors.light.primary,
    fontSize: 13,
    fontWeight: '700',
  },
});
