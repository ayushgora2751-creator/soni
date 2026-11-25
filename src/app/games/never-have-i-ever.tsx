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

const STATEMENTS = [
  "Never have I ever pretended to be asleep just to avoid doing something.",
  "Never have I ever stalked your old social media photos before our first date.",
  "Never have I ever secretly re-gifted a present or worn an outfit with the tag on.",
  "Never have I ever practiced what I was going to say in the mirror before seeing you.",
  "Never have I ever cried during an animated movie.",
  "Never have I ever eaten food off the floor after the 5-second rule.",
  "Never have I ever fallen in love at first sight before meeting you.",
  "Never have I ever gotten completely lost and refused to ask for directions.",
];

export default function NeverHaveIEverScreen() {
  const router = useRouter();
  const [index, setIndex] = useState(0);
  const [myFingers, setMyFingers] = useState(5);
  const [partnerFingers, setPartnerFingers] = useState(5);
  const [userDidIt, setUserDidIt] = useState<boolean | null>(null);

  const current = STATEMENTS[index];

  const handleChoice = (iHave: boolean) => {
    try { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium); } catch {}
    setUserDidIt(iHave);
    if (iHave) {
      setMyFingers(f => Math.max(0, f - 1));
    }
    // simulated partner
    if (Math.random() > 0.5) {
      setPartnerFingers(f => Math.max(0, f - 1));
    }
  };

  const handleNext = () => {
    setUserDidIt(null);
    if (index < STATEMENTS.length - 1) {
      setIndex(i => i + 1);
    } else {
      setIndex(0);
    }
  };

  return (
    <GradientContainer variant="light">
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.topBar}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <Text style={styles.backBtnText}>‹ Back</Text>
          </TouchableOpacity>
          <Text style={[typography.h3, styles.title]}>Never Have I Ever</Text>
          <Badge label={`#${index + 1}`} variant="primary" />
        </View>

        {/* Lives / Fingers Counter */}
        <View style={styles.livesRow}>
          <View style={styles.livesCard}>
            <Text style={styles.livesLabel}>Your Hearts</Text>
            <Text style={styles.livesEmojis}>{'💖'.repeat(myFingers) || '💔'}</Text>
          </View>
          <View style={styles.livesCard}>
            <Text style={styles.livesLabel}>Partner's Hearts</Text>
            <Text style={styles.livesEmojis}>{'💖'.repeat(partnerFingers) || '💔'}</Text>
          </View>
        </View>

        <GlassCard style={styles.card} variant="glow">
          <Badge label="STATEMENT" variant="lavender" />
          <Text style={[typography.h2, styles.statementText]}>
            "{current}"
          </Text>

          {userDidIt === null ? (
            <View style={styles.btnRow}>
              <Button
                title="I HAVE 🙋"
                variant="primary"
                onPress={() => handleChoice(true)}
                style={{ flex: 1 }}
              />
              <Button
                title="I NEVER 🙅"
                variant="outline"
                onPress={() => handleChoice(false)}
                style={{ flex: 1 }}
              />
            </View>
          ) : (
            <View style={styles.responseBox}>
              <Text style={styles.responseTxt}>
                {userDidIt
                  ? '😮 You put a heart down! Time to share the story behind it!'
                  : '😇 Innocent this round! Let partner share if they did!'}
              </Text>
              <Button
                title="Next Card ›"
                onPress={handleNext}
                style={{ marginTop: spacing.md, width: '100%' }}
              />
            </View>
          )}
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
  livesRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.lg,
    gap: spacing.md,
  },
  livesCard: {
    flex: 1,
    backgroundColor: colors.light.surfaceSecondary,
    padding: spacing.md,
    borderRadius: 16,
    alignItems: 'center',
  },
  livesLabel: {
    fontSize: 11,
    color: colors.light.textSecondary,
    fontWeight: '700',
    marginBottom: 4,
  },
  livesEmojis: {
    fontSize: 16,
  },
  card: {
    padding: spacing.xl,
    alignItems: 'center',
  },
  statementText: {
    color: colors.light.text,
    textAlign: 'center',
    marginVertical: spacing.xl,
    lineHeight: 32,
  },
  btnRow: {
    flexDirection: 'row',
    gap: spacing.md,
    width: '100%',
  },
  responseBox: {
    width: '100%',
    alignItems: 'center',
  },
  responseTxt: {
    color: colors.light.primaryDark,
    fontWeight: '600',
    textAlign: 'center',
    fontSize: 15,
  },
});
