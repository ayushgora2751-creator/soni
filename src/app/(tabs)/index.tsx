import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { useRouter } from 'expo-router';
import { GradientContainer } from '../../components/common/GradientContainer';
import { GlassCard } from '../../components/common/GlassCard';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { CoupleHeader } from '../../components/couple/CoupleHeader';
import { FloatingHearts } from '../../components/animations/FloatingHearts';
import { useAuth } from '../../features/auth/providers/AuthProvider';
import { useCouple } from '../../features/couples/providers/CoupleProvider';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing } from '../../theme/spacing';

const { width } = Dimensions.get('window');

export default function OurSpaceScreen() {
  const router = useRouter();
  const { profile } = useAuth();
  const { partner, daysCount, anniversaryCountdown, sendHeartPulse } = useCouple();

  return (
    <GradientContainer variant="light">
      <FloatingHearts count={8} />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero Header with Partner Avatars & Touch Sync */}
        <CoupleHeader
          userDisplayName={profile?.display_name || 'You'}
          userAvatar={profile?.avatar_url}
          partnerDisplayName={partner?.display_name || 'Partner'}
          partnerAvatar={partner?.avatar_url}
          daysTogetherCount={daysCount}
          onHeartTap={sendHeartPulse}
        />

        {/* Anniversary Countdown Banner */}
        <GlassCard style={styles.anniversaryCard} variant="glow">
          <View style={styles.anniversaryRow}>
            <View>
              <Text style={[typography.caption, { color: colors.light.textSecondary }]}>
                NEXT ANNIVERSARY
              </Text>
              <Text style={[typography.h3, { color: colors.light.primaryDark }]}>
                {anniversaryCountdown === 0
                  ? "🎉 It's Today! Happy Anniversary! 💕"
                  : `${anniversaryCountdown} days to go 🥂`}
              </Text>
            </View>
            <Text style={styles.partyIcon}>🍾</Text>
          </View>
        </GlassCard>

        {/* Daily Romantic Message */}
        <GlassCard style={styles.card}>
          <View style={styles.cardHeader}>
            <Badge label="TODAY'S ROMANTIC NOTE" variant="primary" />
            <Text style={styles.dateText}>
              {new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
            </Text>
          </View>
          <Text style={[typography.romantic, styles.romanticQuote]}>
            "In all the world, there is no heart for me like yours. In all the world, there is no love for you like mine."
          </Text>
          <Text style={[typography.caption, { color: colors.light.textSecondary, textAlign: 'right' }]}>
            — Maya Angelou
          </Text>
        </GlassCard>

        {/* Daily Challenge Card */}
        <GlassCard style={styles.card} variant="accent">
          <View style={styles.cardHeader}>
            <Badge label="DAILY COUPLE CHALLENGE" variant="lavender" />
            <Text style={styles.flameIcon}>🔥 Streak: 7 Days</Text>
          </View>
          <Text style={[typography.h4, styles.challengeTitle]}>
            Three Little Words
          </Text>
          <Text style={[typography.bodySmall, styles.challengeDesc]}>
            Tell your partner three specific little things they did this week that made you smile or feel loved.
          </Text>
          <Button
            title="Complete Today's Challenge"
            size="sm"
            onPress={() => router.push('/games/daily-challenge' as any)}
            style={styles.cardActionBtn}
          />
        </GlassCard>

        {/* Quick Launchers: Games & Memories */}
        <View style={styles.quickLaunchRow}>
          <TouchableOpacity
            style={styles.quickCard}
            activeOpacity={0.8}
            onPress={() => router.push('/games/together-we-win' as any)}
          >
            <GlassCard style={styles.innerQuickCard}>
              <Text style={styles.quickIcon}>🎮</Text>
              <Text style={[typography.h4, styles.quickTitle]}>Together We Win</Text>
              <Text style={[typography.caption, styles.quickSub]}>
                Synchronized 2-Player Co-op
              </Text>
            </GlassCard>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.quickCard}
            activeOpacity={0.8}
            onPress={() => router.push('/love-corner/love-letters' as any)}
          >
            <GlassCard style={styles.innerQuickCard}>
              <Text style={styles.quickIcon}>💌</Text>
              <Text style={[typography.h4, styles.quickTitle]}>Love Letters</Text>
              <Text style={[typography.caption, styles.quickSub]}>
                AI & Handcrafted Romance
              </Text>
            </GlassCard>
          </TouchableOpacity>
        </View>

        {/* Bottom padding for tab bar */}
        <View style={{ height: 100 }} />
      </ScrollView>
    </GradientContainer>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xs,
  },
  anniversaryCard: {
    marginVertical: spacing.sm,
    backgroundColor: 'rgba(255, 235, 245, 0.85)',
  },
  anniversaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  partyIcon: {
    fontSize: 32,
  },
  card: {
    marginVertical: spacing.sm,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  dateText: {
    fontSize: 12,
    color: colors.light.textSecondary,
    fontWeight: '600',
  },
  flameIcon: {
    fontSize: 12,
    color: colors.light.primaryDark,
    fontWeight: '700',
  },
  romanticQuote: {
    color: colors.light.text,
    marginVertical: spacing.xs,
  },
  challengeTitle: {
    color: colors.light.text,
    marginBottom: 4,
  },
  challengeDesc: {
    color: colors.light.textSecondary,
    marginBottom: spacing.md,
  },
  cardActionBtn: {
    alignSelf: 'flex-start',
  },
  quickLaunchRow: {
    flexDirection: 'row',
    gap: spacing.md,
    marginTop: spacing.sm,
  },
  quickCard: {
    flex: 1,
  },
  innerQuickCard: {
    alignItems: 'center',
    padding: spacing.md,
  },
  quickIcon: {
    fontSize: 36,
    marginBottom: spacing.xs,
  },
  quickTitle: {
    color: colors.light.text,
    fontSize: 15,
    textAlign: 'center',
  },
  quickSub: {
    color: colors.light.textSecondary,
    textAlign: 'center',
    marginTop: 2,
  },
});
