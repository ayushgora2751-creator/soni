import React, { useState } from 'react';
import { StyleSheet, View, Text, Share, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { GradientContainer } from '../../components/common/GradientContainer';
import { GlassCard } from '../../components/common/GlassCard';
import { Input } from '../../components/common/Input';
import { Button } from '../../components/common/Button';
import { useCouple } from '../../features/couples/providers/CoupleProvider';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing } from '../../theme/spacing';

export default function CoupleConnectScreen() {
  const router = useRouter();
  const { createInvitation, joinWithCode } = useCouple();
  const [inviteCode, setInviteCode] = useState('');
  const [generatedCode, setGeneratedCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [joinLoading, setJoinLoading] = useState(false);

  const handleGenerateCode = async () => {
    setLoading(true);
    const code = await createInvitation();
    setGeneratedCode(code);
    setLoading(false);
  };

  const handleShare = async () => {
    if (!generatedCode) return;
    try {
      await Share.share({
        message: `Connect with me on Two Hearts! Use our private invitation code: ${generatedCode}`,
      });
    } catch {}
  };

  const handleJoin = async () => {
    if (!inviteCode) return;
    setJoinLoading(true);
    const res = await joinWithCode(inviteCode);
    setJoinLoading(false);
    if (res.success) {
      router.replace('/(tabs)');
    } else {
      Alert.alert('Connection Failed', res.error || 'Please check the code and try again.');
    }
  };

  return (
    <GradientContainer variant="dreamy">
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.heartEmoji}>💞</Text>
          <Text style={[typography.h2, styles.title]}>Connect With Your Partner</Text>
          <Text style={[typography.body, styles.subtitle]}>
            Link your two accounts to unlock your shared private space.
          </Text>
        </View>

        {/* Option 1: Generate Code */}
        <GlassCard style={styles.card}>
          <Text style={[typography.h4, styles.cardTitle]}>Option 1: Invite Your Partner</Text>
          <Text style={[typography.bodySmall, styles.cardDesc]}>
            Generate a private code and share it with your partner.
          </Text>

          {generatedCode ? (
            <View style={styles.codeContainer}>
              <Text style={styles.codeText}>{generatedCode}</Text>
              <Button
                title="Share Invitation Code"
                size="sm"
                onPress={handleShare}
                style={styles.actionBtn}
              />
            </View>
          ) : (
            <Button
              title="Generate Invitation Code"
              variant="secondary"
              loading={loading}
              onPress={handleGenerateCode}
              style={styles.actionBtn}
            />
          )}
        </GlassCard>

        <View style={styles.divider}>
          <View style={styles.line} />
          <Text style={styles.orText}>OR</Text>
          <View style={styles.line} />
        </View>

        {/* Option 2: Join with Code */}
        <GlassCard style={styles.card}>
          <Text style={[typography.h4, styles.cardTitle]}>Option 2: Enter Partner's Code</Text>
          <Text style={[typography.bodySmall, styles.cardDesc]}>
            Did your partner already generate a code? Enter it below:
          </Text>

          <Input
            placeholder="e.g. HEART982"
            value={inviteCode}
            onChangeText={setInviteCode}
            autoCapitalize="characters"
          />

          <Button
            title="Join Couple Space"
            onPress={handleJoin}
            loading={joinLoading}
            style={styles.actionBtn}
          />
        </GlassCard>

        <Button
          title="Enter Demo Space Directly"
          variant="ghost"
          onPress={() => router.replace('/(tabs)')}
          style={styles.skipBtn}
        />
      </View>
    </GradientContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: spacing.lg,
    justifyContent: 'center',
    maxWidth: 480,
    width: '100%',
    alignSelf: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  heartEmoji: {
    fontSize: 48,
    marginBottom: spacing.xs,
  },
  title: {
    color: '#FFFFFF',
    textAlign: 'center',
  },
  subtitle: {
    color: 'rgba(255, 255, 255, 0.85)',
    textAlign: 'center',
    marginTop: spacing.xs,
    paddingHorizontal: spacing.md,
  },
  card: {
    marginBottom: spacing.md,
    padding: spacing.lg,
  },
  cardTitle: {
    color: colors.light.text,
  },
  cardDesc: {
    color: colors.light.textSecondary,
    marginVertical: spacing.xs,
  },
  actionBtn: {
    marginTop: spacing.sm,
  },
  codeContainer: {
    alignItems: 'center',
    paddingVertical: spacing.md,
    backgroundColor: colors.light.surfaceSecondary,
    borderRadius: 12,
    marginTop: spacing.sm,
  },
  codeText: {
    fontSize: 28,
    fontWeight: '800',
    color: colors.light.primaryDark,
    letterSpacing: 4,
    marginBottom: spacing.sm,
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: spacing.sm,
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.4)',
  },
  orText: {
    color: '#FFFFFF',
    fontWeight: '700',
    marginHorizontal: spacing.md,
    fontSize: 12,
  },
  skipBtn: {
    marginTop: spacing.sm,
  },
});
