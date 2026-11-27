import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Modal,
  Dimensions,
} from 'react-native';
import * as Haptics from 'expo-haptics';
import { GlassCard } from '../common/GlassCard';
import { Button } from '../common/Button';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing, borderRadius } from '../../theme/spacing';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export interface LovePopType {
  id: 'kiss_burst' | 'heart_shower' | 'cuddle_hug' | 'love_bomb' | 'sparkle_touch';
  title: string;
  emoji: string;
  description: string;
  burstParticles: string[];
}

export const LOVE_POPS: LovePopType[] = [
  {
    id: 'kiss_burst',
    title: 'Sweet Kiss Burst',
    emoji: '💋',
    description: 'Shower your soulmate’s screen in sweet floating kisses!',
    burstParticles: ['💋', '😘', '💖', '✨', '💋', '💋'],
  },
  {
    id: 'heart_shower',
    title: 'Glowing Heart Shower',
    emoji: '💖',
    description: 'A cascading rain of neon hearts and love sparkles.',
    burstParticles: ['💖', '💕', '💗', '💓', '✨', '💖'],
  },
  {
    id: 'cuddle_hug',
    title: 'Warm Cuddle Hug',
    emoji: '🫂',
    description: 'Sending warmth, safety, and an unbreakable virtual embrace.',
    burstParticles: ['🫂', '🌸', '💜', '✨', '🫂', '🕊️'],
  },
  {
    id: 'love_bomb',
    title: 'Romantic Love Bomb',
    emoji: '💣💥',
    description: 'BOOM! An overwhelming explosion of affection and fireworks!',
    burstParticles: ['💥', '💖', '🎆', '🔥', '✨', '🎉'],
  },
  {
    id: 'sparkle_touch',
    title: 'Starlight Sparkle Touch',
    emoji: '✨',
    description: 'A gentle, romantic touch across the starlit night sky.',
    burstParticles: ['✨', '⭐', '🌟', '💫', '🌌', '✨'],
  },
];

interface LovePopModalProps {
  visible: boolean;
  onClose: () => void;
  onSendLovePop: (pop: LovePopType) => void;
}

export const LovePopModal: React.FC<LovePopModalProps> = ({
  visible,
  onClose,
  onSendLovePop,
}) => {
  const handleSelect = (pop: LovePopType) => {
    try { Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success); } catch {}
    onSendLovePop(pop);
    onClose();
  };

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.modalBg}>
        <GlassCard variant="glow" style={styles.card}>
          <View style={styles.header}>
            <Text style={styles.headerEmoji}>💋✨</Text>
            <Text style={[typography.h3, styles.title]}>Send a Love Pop</Text>
            <Text style={styles.subtitle}>
              Trigger an instant interactive surprise on your partner’s screen!
            </Text>
          </View>

          <View style={styles.popGrid}>
            {LOVE_POPS.map((pop) => (
              <TouchableOpacity
                key={pop.id}
                activeOpacity={0.8}
                style={styles.popItem}
                onPress={() => handleSelect(pop)}
              >
                <View style={styles.popIconCircle}>
                  <Text style={styles.popEmoji}>{pop.emoji}</Text>
                </View>
                <View style={styles.popInfo}>
                  <Text style={styles.popTitle}>{pop.title}</Text>
                  <Text style={styles.popDesc}>{pop.description}</Text>
                </View>
                <Text style={styles.sendArrow}>Send ➔</Text>
              </TouchableOpacity>
            ))}
          </View>

          <Button
            title="Cancel"
            variant="secondary"
            onPress={onClose}
            style={{ marginTop: spacing.md, width: '100%' }}
          />
        </GlassCard>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalBg: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.8)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.md,
  },
  card: {
    width: '100%',
    maxHeight: '85%',
    padding: spacing.lg,
  },
  header: {
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  headerEmoji: {
    fontSize: 34,
  },
  title: {
    color: '#FFF',
    marginTop: 4,
  },
  subtitle: {
    color: 'rgba(255, 255, 255, 0.75)',
    fontSize: 12,
    textAlign: 'center',
    marginTop: 2,
  },
  popGrid: {
    gap: spacing.xs,
  },
  popItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: borderRadius.lg,
    padding: spacing.sm,
    borderWidth: 1,
    borderColor: 'rgba(255, 117, 169, 0.25)',
  },
  popIconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 117, 169, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.sm,
  },
  popEmoji: {
    fontSize: 22,
  },
  popInfo: {
    flex: 1,
  },
  popTitle: {
    color: '#FFF',
    fontSize: 13,
    fontWeight: '800',
  },
  popDesc: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 11,
    marginTop: 2,
  },
  sendArrow: {
    color: colors.light.primary,
    fontSize: 12,
    fontWeight: '800',
    marginLeft: 6,
  },
});
