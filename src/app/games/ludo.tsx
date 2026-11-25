import React, { useState } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { GradientContainer } from '../../components/common/GradientContainer';
import { GlassCard } from '../../components/common/GlassCard';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing, borderRadius } from '../../theme/spacing';

export default function LudoScreen() {
  const router = useRouter();
  const [p1Tokens, setP1Tokens] = useState<number[]>([0, 0]); // positions 0 to 24 (Home)
  const [p2Tokens, setP2Tokens] = useState<number[]>([0, 0]);
  const [isP1Turn, setIsP1Turn] = useState(true);
  const [dice, setDice] = useState<number | null>(null);
  const [rolling, setRolling] = useState(false);

  const rollDice = () => {
    if (rolling) return;
    try { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium); } catch {}
    setRolling(true);

    setTimeout(() => {
      const rolled = Math.floor(Math.random() * 6) + 1;
      setDice(rolled);
      setRolling(false);

      // Auto-move first token
      if (isP1Turn) {
        setP1Tokens(prev => [Math.min(24, prev[0] + rolled), prev[1]]);
      } else {
        setP2Tokens(prev => [Math.min(24, prev[0] + rolled), prev[1]]);
      }

      setIsP1Turn(!isP1Turn);
    }, 450);
  };

  return (
    <GradientContainer variant="light">
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.topBar}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <Text style={styles.backBtnText}>‹ Back</Text>
          </TouchableOpacity>
          <Text style={[typography.h3, styles.title]}>Couple Ludo Race</Text>
          <Badge
            label={isP1Turn ? "YOUR TURN (💖)" : "PARTNER'S TURN (💜)"}
            variant={isP1Turn ? 'primary' : 'lavender'}
          />
        </View>

        {/* Token Progress Tracks */}
        <GlassCard style={styles.trackCard} variant="glow">
          <View style={styles.trackRow}>
            <Text style={styles.trackLabel}>👸 You (Token 1):</Text>
            <View style={styles.progressBar}>
              <View style={[styles.progressFillPink, { width: `${(p1Tokens[0] / 24) * 100}%` }]} />
            </View>
            <Text style={styles.posText}>{p1Tokens[0]}/24</Text>
          </View>

          <View style={styles.trackRow}>
            <Text style={styles.trackLabel}>🤴 Partner (Token 1):</Text>
            <View style={styles.progressBar}>
              <View style={[styles.progressFillPurple, { width: `${(p2Tokens[0] / 24) * 100}%` }]} />
            </View>
            <Text style={styles.posText}>{p2Tokens[0]}/24</Text>
          </View>
        </GlassCard>

        {/* Dice Area */}
        <GlassCard style={styles.diceCard}>
          <Text style={styles.diceEmoji}>{rolling ? '🎲' : (dice ? `🎲 ${dice}` : '🎲')}</Text>
          <Button
            title={rolling ? 'Rolling...' : 'Roll Dice & Advance Track 🎲'}
            onPress={rollDice}
            loading={rolling}
            style={{ width: '100%', marginTop: spacing.md }}
          />
        </GlassCard>
      </ScrollView>
    </GradientContainer>
  );
}

const styles = StyleSheet.create({
  scroll: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.md,
    alignItems: 'center',
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    marginBottom: spacing.md,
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
  trackCard: {
    width: '100%',
    maxWidth: 340,
    padding: spacing.md,
    gap: spacing.md,
    marginBottom: spacing.md,
  },
  trackRow: {
    gap: 4,
  },
  trackLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.light.text,
  },
  progressBar: {
    width: '100%',
    height: 18,
    backgroundColor: colors.light.surfaceSecondary,
    borderRadius: 9,
    overflow: 'hidden',
  },
  progressFillPink: {
    height: '100%',
    backgroundColor: colors.light.primary,
  },
  progressFillPurple: {
    height: '100%',
    backgroundColor: colors.light.purple,
  },
  posText: {
    fontSize: 11,
    color: colors.light.textSecondary,
    fontWeight: '700',
    alignSelf: 'flex-end',
  },
  diceCard: {
    width: '100%',
    maxWidth: 340,
    alignItems: 'center',
    padding: spacing.xl,
  },
  diceEmoji: {
    fontSize: 48,
  },
});
