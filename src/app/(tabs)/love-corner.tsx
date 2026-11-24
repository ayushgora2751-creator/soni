import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { useRouter } from 'expo-router';
import { GradientContainer } from '../../components/common/GradientContainer';
import { GlassCard } from '../../components/common/GlassCard';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing } from '../../theme/spacing';

const COMPLIMENTS = [
  "You have the kindest heart I have ever known.",
  "Your smile instantly brightens even my darkest days.",
  "I am so proud of how dedicated and brave you are.",
  "Everything is simply warmer and safer when you're around.",
  "You are my favorite thought from morning till night.",
];

export default function LoveCornerScreen() {
  const router = useRouter();
  const [complimentIndex, setComplimentIndex] = useState(0);

  const nextCompliment = () => {
    setComplimentIndex((prev) => (prev + 1) % COMPLIMENTS.length);
  };

  return (
    <GradientContainer variant="light">
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.header}>
          <Text style={[typography.h2, styles.title]}>Love Corner</Text>
          <Text style={[typography.body, styles.subtitle]}>
            Personalized love letters, virtual gifts, and relationship whispers.
          </Text>
        </View>

        {/* Feature 1: Love Letters */}
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => router.push('/love-corner/love-letters' as any)}
        >
          <GlassCard style={styles.featureCard} variant="glow">
            <View style={styles.featureRow}>
              <Text style={styles.featureIcon}>💌</Text>
              <View style={styles.featureInfo}>
                <Badge label="ROMANTIC LETTERS" variant="primary" />
                <Text style={[typography.h3, styles.cardTitle]}>Love Letters</Text>
                <Text style={[typography.bodySmall, styles.cardDesc]}>
                  Write handwritten-style notes or generate AI personalized letters with wax-seal envelopes.
                </Text>
              </View>
            </View>
          </GlassCard>
        </TouchableOpacity>

        {/* Feature 2: Virtual Gifts */}
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => router.push('/love-corner/virtual-gifts' as any)}
        >
          <GlassCard style={styles.featureCard}>
            <View style={styles.featureRow}>
              <Text style={styles.featureIcon}>🎁</Text>
              <View style={styles.featureInfo}>
                <Badge label="VIRTUAL SURPRISES" variant="lavender" />
                <Text style={[typography.h3, styles.cardTitle]}>Virtual Gifts</Text>
                <Text style={[typography.bodySmall, styles.cardDesc]}>
                  Send roses, glowing hearts, teddy bears and chocolates with particle celebration effects.
                </Text>
              </View>
            </View>
          </GlassCard>
        </TouchableOpacity>

        {/* Feature 3: Daily Compliment Generator */}
        <GlassCard style={styles.featureCard} variant="accent">
          <View style={styles.complimentHeader}>
            <Badge label="SWEET COMPLIMENT GENERATOR" variant="primary" />
            <TouchableOpacity onPress={nextCompliment}>
              <Text style={styles.refreshIcon}>🔄 New</Text>
            </TouchableOpacity>
          </View>
          <Text style={[typography.romantic, styles.complimentText]}>
            "{COMPLIMENTS[complimentIndex]}"
          </Text>
          <Button
            title="Whisper This To Partner"
            size="sm"
            variant="outline"
            onPress={nextCompliment}
            style={styles.whisperBtn}
          />
        </GlassCard>

        {/* Feature 4: Shared Date Wishlist */}
        <GlassCard style={styles.featureCard}>
          <Badge label="SHARED WISHLIST" variant="lavender" />
          <Text style={[typography.h4, styles.cardTitle, { marginTop: 4 }]}>
            Upcoming Date Ideas & Dreams
          </Text>
          <View style={styles.wishlistList}>
            <Text style={styles.wishlistItem}>✨ Sunset picnic by the botanical gardens</Text>
            <Text style={styles.wishlistItem}>✨ Pottery workshop together on Saturday</Text>
            <Text style={styles.wishlistItem}>✨ Weekend cabin getaway under the stars</Text>
          </View>
        </GlassCard>

        <View style={{ height: 100 }} />
      </ScrollView>
    </GradientContainer>
  );
}

const styles = StyleSheet.create({
  scroll: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
  },
  header: {
    marginBottom: spacing.lg,
  },
  title: {
    color: colors.light.text,
  },
  subtitle: {
    color: colors.light.textSecondary,
    marginTop: 4,
  },
  featureCard: {
    marginBottom: spacing.md,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  featureIcon: {
    fontSize: 44,
  },
  featureInfo: {
    flex: 1,
  },
  cardTitle: {
    color: colors.light.text,
    marginTop: 2,
  },
  cardDesc: {
    color: colors.light.textSecondary,
    marginTop: 2,
  },
  complimentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  refreshIcon: {
    color: colors.light.primaryDark,
    fontWeight: '700',
    fontSize: 13,
  },
  complimentText: {
    color: colors.light.text,
    marginVertical: spacing.sm,
  },
  whisperBtn: {
    alignSelf: 'flex-start',
    marginTop: spacing.xs,
  },
  wishlistList: {
    marginTop: spacing.sm,
    gap: 6,
  },
  wishlistItem: {
    fontSize: 14,
    color: colors.light.textSecondary,
  },
});
