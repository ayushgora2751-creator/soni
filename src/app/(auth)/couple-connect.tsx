import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  Share,
  TouchableOpacity,
  ScrollView,
  Modal,
} from 'react-native';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { GradientContainer } from '../../components/common/GradientContainer';
import { GlassCard } from '../../components/common/GlassCard';
import { Input } from '../../components/common/Input';
import { Button } from '../../components/common/Button';
import { FloatingHearts } from '../../components/animations/FloatingHearts';
import { useCouple } from '../../features/couples/providers/CoupleProvider';
import { useAuth } from '../../features/auth/providers/AuthProvider';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing, borderRadius } from '../../theme/spacing';

export default function CoupleConnectScreen() {
  const router = useRouter();
  const { user, profile } = useAuth();
  const { bondWithPartner, createInvitation } = useCouple();

  // Generated code for user
  const [myCode, setMyCode] = useState('HEART-8492');
  const [partnerCode, setPartnerCode] = useState('');
  const [partnerName, setPartnerName] = useState('Jordan');
  const [anniversaryPreset, setAnniversaryPreset] = useState<'today' | '100days' | '1year' | 'custom'>('100days');
  const [customDate, setCustomDate] = useState('2024-02-14');

  const [loading, setLoading] = useState(false);
  const [bondedModalVisible, setBondedModalVisible] = useState(false);
  const [bondedDays, setBondedDays] = useState(100);

  const getComputedAnniversary = (): string => {
    const now = new Date();
    if (anniversaryPreset === 'today') {
      return now.toISOString().split('T')[0];
    }
    if (anniversaryPreset === '100days') {
      const past = new Date(now.getTime() - 100 * 24 * 60 * 60 * 1000);
      return past.toISOString().split('T')[0];
    }
    if (anniversaryPreset === '1year') {
      const past = new Date(now.getTime() - 365 * 24 * 60 * 60 * 1000);
      return past.toISOString().split('T')[0];
    }
    return customDate || '2024-02-14';
  };

  const handleShare = async () => {
    try {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      await Share.share({
        message: `Connect with me on Two Hearts! Our private couple pairing code is: ${myCode}. Download the app and let's start counting our days together! 💕`,
      });
    } catch {}
  };

  const handleBond = async () => {
    try { Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success); } catch {}
    setLoading(true);

    const anniversary = getComputedAnniversary();
    const res = await bondWithPartner(partnerCode || myCode, partnerName, anniversary);
    setLoading(false);

    setBondedDays(res.days);
    setBondedModalVisible(true);
  };

  const handleProceedToApp = () => {
    setBondedModalVisible(false);
    router.replace('/(tabs)');
  };

  return (
    <GradientContainer variant="dreamy">
      <FloatingHearts count={16} />

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.container}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.heartEmoji}>💞✨</Text>
            <Text style={[typography.h2, styles.title]}>Pair Your Hearts</Text>
            <Text style={[typography.body, styles.subtitle]}>
              Link your private accounts and start counting your unbroken days of love!
            </Text>
          </View>

          {/* Section 1: Your Pairing Code */}
          <GlassCard style={styles.card} variant="glow">
            <Text style={[typography.h4, styles.cardTitle]}>1. Your Couple Pairing Code</Text>
            <Text style={styles.cardDesc}>
              Share this private code with your partner to bond together.
            </Text>

            <View style={styles.codeContainer}>
              <Text style={styles.codeText}>{myCode}</Text>
            </View>

            <Button
              title="Share / Copy Pairing Code 💌"
              size="sm"
              variant="outline"
              onPress={handleShare}
              style={{ marginTop: spacing.sm }}
            />
          </GlassCard>

          <View style={styles.divider}>
            <View style={styles.line} />
            <Text style={styles.orText}>OR PAIR TOGETHER</Text>
            <View style={styles.line} />
          </View>

          {/* Section 2: Enter Partner's Code & Set Anniversary Date */}
          <GlassCard style={styles.card} variant="glow">
            <Text style={[typography.h4, styles.cardTitle]}>2. Bond With Partner & Start Days Counter</Text>
            <Text style={styles.cardDesc}>
              Enter your partner’s pairing code and select when your love journey started:
            </Text>

            <Input
              label="Partner's Pairing Code"
              placeholder="e.g. HEART-1234"
              value={partnerCode}
              onChangeText={setPartnerCode}
              autoCapitalize="characters"
            />

            <Input
              label="Partner's Name / Nickname"
              placeholder="e.g. Jordan"
              value={partnerName}
              onChangeText={setPartnerName}
            />

            {/* Anniversary Date Presets */}
            <Text style={styles.presetLabel}>When Did Your Journey Begin?</Text>
            <View style={styles.presetRow}>
              <TouchableOpacity
                style={[styles.presetChip, anniversaryPreset === 'today' && styles.presetChipActive]}
                onPress={() => setAnniversaryPreset('today')}
              >
                <Text style={[styles.presetText, anniversaryPreset === 'today' && styles.presetTextActive]}>
                  Today (Day 1) ✨
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.presetChip, anniversaryPreset === '100days' && styles.presetChipActive]}
                onPress={() => setAnniversaryPreset('100days')}
              >
                <Text style={[styles.presetText, anniversaryPreset === '100days' && styles.presetTextActive]}>
                  100 Days Ago 💖
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.presetChip, anniversaryPreset === '1year' && styles.presetChipActive]}
                onPress={() => setAnniversaryPreset('1year')}
              >
                <Text style={[styles.presetText, anniversaryPreset === '1year' && styles.presetTextActive]}>
                  1 Year Ago 🥂
                </Text>
              </TouchableOpacity>
            </View>

            <Button
              title="Bond Our Hearts & Start Days Counter 💕"
              loading={loading}
              onPress={handleBond}
              style={styles.bondBtn}
            />
          </GlassCard>

          {/* Quick Demo Pairing */}
          <Button
            title="Instant Preview as Alex & Jordan"
            variant="ghost"
            onPress={() => {
              setPartnerCode('HEART-8492');
              setPartnerName('Jordan');
              handleBond();
            }}
            style={styles.skipBtn}
          />
        </View>
      </ScrollView>

      {/* Bonded Celebration Modal */}
      <Modal visible={bondedModalVisible} transparent animationType="fade">
        <View style={styles.modalBg}>
          <GlassCard variant="glow" style={styles.modalCard}>
            <Text style={styles.modalHeart}>💖🎉💍</Text>
            <Text style={[typography.h2, styles.modalTitle]}>Hearts Bonded!</Text>
            <Text style={styles.modalSubtitle}>
              Two hearts, one private universe. Your live days counter is now active!
            </Text>

            <View style={styles.daysCounterBox}>
              <Text style={styles.daysCounterNum}>{bondedDays}</Text>
              <Text style={styles.daysCounterLabel}>DAYS TOGETHER & COUNTING</Text>
            </View>

            <Button
              title="Enter Our Space Now ➔"
              onPress={handleProceedToApp}
              style={{ width: '100%', marginTop: spacing.md }}
            />
          </GlassCard>
        </View>
      </Modal>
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
    color: 'rgba(255, 255, 255, 0.9)',
    textAlign: 'center',
    marginTop: spacing.xs,
    paddingHorizontal: spacing.md,
  },
  card: {
    marginBottom: spacing.md,
    padding: spacing.lg,
    backgroundColor: 'rgba(255, 255, 255, 0.94)',
  },
  cardTitle: {
    color: colors.light.text,
  },
  cardDesc: {
    color: colors.light.textSecondary,
    fontSize: 12,
    marginVertical: spacing.xs,
    lineHeight: 16,
  },
  codeContainer: {
    alignItems: 'center',
    paddingVertical: spacing.sm,
    backgroundColor: 'rgba(255, 117, 169, 0.15)',
    borderRadius: borderRadius.lg,
    marginVertical: spacing.xs,
    borderWidth: 1.5,
    borderColor: colors.light.primary,
    borderStyle: 'dashed',
  },
  codeText: {
    fontSize: 26,
    fontWeight: '900',
    color: colors.light.primaryDark,
    letterSpacing: 3,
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
    fontWeight: '800',
    marginHorizontal: spacing.md,
    fontSize: 11,
    letterSpacing: 1,
  },
  presetLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.light.text,
    marginTop: spacing.sm,
    marginBottom: 6,
  },
  presetRow: {
    flexDirection: 'row',
    gap: 6,
    marginBottom: spacing.md,
  },
  presetChip: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 4,
    borderRadius: borderRadius.md,
    backgroundColor: 'rgba(0,0,0,0.06)',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'transparent',
  },
  presetChipActive: {
    backgroundColor: 'rgba(255, 117, 169, 0.2)',
    borderColor: colors.light.primary,
  },
  presetText: {
    fontSize: 11,
    fontWeight: '600',
    color: colors.light.textSecondary,
  },
  presetTextActive: {
    color: colors.light.primaryDark,
    fontWeight: '800',
  },
  bondBtn: {
    marginTop: spacing.xs,
  },
  skipBtn: {
    marginTop: spacing.xs,
  },
  modalBg: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.85)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.lg,
  },
  modalCard: {
    width: '100%',
    padding: spacing.xl,
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.96)',
  },
  modalHeart: {
    fontSize: 52,
    marginBottom: spacing.xs,
  },
  modalTitle: {
    color: colors.light.text,
    textAlign: 'center',
  },
  modalSubtitle: {
    color: colors.light.textSecondary,
    textAlign: 'center',
    fontSize: 13,
    marginTop: 4,
    lineHeight: 18,
  },
  daysCounterBox: {
    backgroundColor: 'rgba(255, 117, 169, 0.18)',
    borderRadius: borderRadius.xl,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
    alignItems: 'center',
    marginVertical: spacing.lg,
    borderWidth: 2,
    borderColor: colors.light.primary,
  },
  daysCounterNum: {
    fontSize: 48,
    fontWeight: '900',
    color: colors.light.primaryDark,
  },
  daysCounterLabel: {
    fontSize: 10,
    fontWeight: '800',
    color: colors.light.primary,
    letterSpacing: 1.5,
    marginTop: 2,
  },
});
