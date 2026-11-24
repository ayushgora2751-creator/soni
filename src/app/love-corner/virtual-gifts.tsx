import React, { useState } from 'react';
import { StyleSheet, View, Text, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { GradientContainer } from '../../components/common/GradientContainer';
import { GlassCard } from '../../components/common/GlassCard';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing } from '../../theme/spacing';

const GIFTS = [
  { id: 'rose', emoji: '🌹', name: 'Velvet Rose', desc: 'Symbol of eternal love' },
  { id: 'heart', emoji: '💖', name: 'Glowing Heart', desc: 'A warm pulse of affection' },
  { id: 'teddy', emoji: '🧸', name: 'Cozy Teddy Bear', desc: 'For warm bedtime cuddles' },
  { id: 'chocolate', emoji: '🍫', name: 'Artisan Chocolates', desc: 'Sweet treats for your smile' },
  { id: 'star', emoji: '⭐', name: 'Wish Upon A Star', desc: 'A lucky star in our sky' },
  { id: 'ring', emoji: '💍', name: 'Promise Ring', desc: 'A tender promise of tomorrow' },
];

export default function VirtualGiftsScreen() {
  const router = useRouter();
  const [selectedGift, setSelectedGift] = useState(GIFTS[0]);

  const handleSend = () => {
    try { Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success); } catch {}
    Alert.alert(
      'Gift Delivered! 🎉',
      `You sent ${selectedGift.name} ${selectedGift.emoji} to your partner! Celebration particles will light up their screen.`
    );
  };

  return (
    <GradientContainer variant="light">
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.topBar}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <Text style={styles.backBtnText}>‹ Back</Text>
          </TouchableOpacity>
          <Text style={[typography.h3, styles.title]}>Virtual Gifts</Text>
          <Badge label="SURPRISES" variant="lavender" />
        </View>

        <View style={styles.grid}>
          {GIFTS.map(g => (
            <TouchableOpacity
              key={g.id}
              activeOpacity={0.8}
              onPress={() => setSelectedGift(g)}
              style={styles.giftWrapper}
            >
              <GlassCard
                style={[
                  styles.giftCard,
                  selectedGift.id === g.id && styles.giftCardActive,
                ]}
                variant={selectedGift.id === g.id ? 'glow' : 'default'}
              >
                <Text style={styles.giftEmoji}>{g.emoji}</Text>
                <Text style={[typography.h4, styles.giftName]}>{g.name}</Text>
                <Text style={[typography.caption, styles.giftDesc]}>{g.desc}</Text>
              </GlassCard>
            </TouchableOpacity>
          ))}
        </View>

        <GlassCard style={styles.sendCard} variant="glow">
          <Text style={styles.sendPreview}>
            Sending: {selectedGift.emoji} {selectedGift.name}
          </Text>
          <Button
            title={`Send ${selectedGift.name} to Partner 💕`}
            onPress={handleSend}
            style={{ width: '100%', marginTop: spacing.md }}
          />
        </GlassCard>
      </ScrollView>
    </GradientContainer>
  );
}

const styles = StyleSheet.create({
  scroll: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  backBtn: {
    padding: spacing.xs,
  },
  backBtnText: {
    color: colors.light.text,
    fontSize: 18,
    fontWeight: '700',
  },
  title: {
    color: colors.light.text,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  giftWrapper: {
    width: '47%',
  },
  giftCard: {
    alignItems: 'center',
    padding: spacing.md,
  },
  giftCardActive: {
    borderColor: colors.light.primary,
    borderWidth: 2,
    backgroundColor: 'rgba(255, 235, 245, 0.95)',
  },
  giftEmoji: {
    fontSize: 44,
    marginBottom: 4,
  },
  giftName: {
    color: colors.light.text,
    fontSize: 14,
    textAlign: 'center',
  },
  giftDesc: {
    color: colors.light.textSecondary,
    textAlign: 'center',
    marginTop: 2,
  },
  sendCard: {
    marginTop: spacing.xl,
    padding: spacing.xl,
    alignItems: 'center',
  },
  sendPreview: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.light.primaryDark,
  },
});
