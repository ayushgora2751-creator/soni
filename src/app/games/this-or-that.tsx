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
import { spacing } from '../../theme/spacing';

const PAIRS = [
  { this: 'Morning Coffee Cuddles ☕', that: 'Late Night Stargazing 🌌' },
  { this: 'Spontaneous Road Trip 🚗', that: 'Luxury Resort Spa 💆' },
  { this: 'Cook a 5-Course Meal 🍳', that: 'Order Delicious Takeout 🥡' },
  { this: 'Cozy Bookstore Date 📚', that: 'Lively Amusement Park 🎡' },
  { this: 'Written Love Note 💌', that: 'Surprise Sweet Gift 🎁' },
  { this: 'Matching Pajamas 🧸', that: 'Formal Dressing Up 💃' },
  { this: 'Sunset Walk on Beach 🏖️', that: 'Snowy Cabin Fireplace ❄️' },
];

export default function ThisOrThatScreen() {
  const router = useRouter();
  const [index, setIndex] = useState(0);
  const [userPicks, setUserPicks] = useState<string[]>([]);
  const [finished, setFinished] = useState(false);

  const current = PAIRS[index];

  const handleChoice = (choice: string) => {
    try { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); } catch {}
    const updated = [...userPicks, choice];
    setUserPicks(updated);

    if (index < PAIRS.length - 1) {
      setIndex(i => i + 1);
    } else {
      setFinished(true);
    }
  };

  return (
    <GradientContainer variant="light">
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.topBar}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <Text style={styles.backBtnText}>‹ Back</Text>
          </TouchableOpacity>
          <Text style={[typography.h3, styles.title]}>This or That</Text>
          <Badge label={`${index + 1} / ${PAIRS.length}`} variant="primary" />
        </View>

        {!finished ? (
          <View style={styles.container}>
            <Text style={[typography.caption, styles.subtitle]}>
              DON'T THINK, CHOOSE IN 3 SECONDS!
            </Text>

            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() => handleChoice(current.this)}
              style={styles.cardWrapper}
            >
              <GlassCard style={styles.choiceCard} variant="glow">
                <Text style={styles.choiceTitle}>{current.this}</Text>
              </GlassCard>
            </TouchableOpacity>

            <Text style={styles.orText}>⚡ OR ⚡</Text>

            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() => handleChoice(current.that)}
              style={styles.cardWrapper}
            >
              <GlassCard style={styles.choiceCard} variant="glow">
                <Text style={styles.choiceTitle}>{current.that}</Text>
              </GlassCard>
            </TouchableOpacity>
          </View>
        ) : (
          <GlassCard style={styles.resultCard} variant="glow">
            <Text style={{ fontSize: 50 }}>✨💞🎉</Text>
            <Text style={[typography.h2, { color: colors.light.text, marginTop: 4 }]}>
              Instinct Profile Complete!
            </Text>
            <Text style={[typography.body, { color: colors.light.textSecondary, textAlign: 'center', marginVertical: 8 }]}>
              Here are your immediate romantic inclinations:
            </Text>
            <View style={styles.picksList}>
              {userPicks.map((pick, i) => (
                <Text key={i} style={styles.pickItem}>
                  ✓ {pick}
                </Text>
              ))}
            </View>
            <Button
              title="Compare With Partner's Choices 🥂"
              onPress={() => router.back()}
              style={{ marginTop: spacing.lg, width: '100%' }}
            />
          </GlassCard>
        )}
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
  container: {
    alignItems: 'center',
  },
  subtitle: {
    color: colors.light.primaryDark,
    letterSpacing: 2,
    fontWeight: '800',
    marginBottom: spacing.lg,
  },
  cardWrapper: {
    width: '100%',
  },
  choiceCard: {
    padding: spacing.xxl,
    alignItems: 'center',
    backgroundColor: 'rgba(255, 240, 248, 0.95)',
  },
  choiceTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.light.text,
    textAlign: 'center',
  },
  orText: {
    fontSize: 14,
    fontWeight: '800',
    color: colors.light.lavender,
    marginVertical: spacing.md,
  },
  resultCard: {
    alignItems: 'center',
    padding: spacing.xl,
  },
  picksList: {
    width: '100%',
    backgroundColor: colors.light.surfaceSecondary,
    borderRadius: 16,
    padding: spacing.md,
    gap: 6,
  },
  pickItem: {
    fontSize: 13,
    color: colors.light.text,
    fontWeight: '600',
  },
});
