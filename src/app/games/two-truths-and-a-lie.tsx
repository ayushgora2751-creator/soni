import React, { useState } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, ScrollView, TextInput, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { GradientContainer } from '../../components/common/GradientContainer';
import { GlassCard } from '../../components/common/GlassCard';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing, borderRadius } from '../../theme/spacing';

export default function TwoTruthsAndALieScreen() {
  const router = useRouter();
  const [statement1, setStatement1] = useState('');
  const [statement2, setStatement2] = useState('');
  const [statement3, setStatement3] = useState('');
  const [lieIndex, setLieIndex] = useState<number | null>(null);
  const [locked, setLocked] = useState(false);
  const [partnerGuess, setPartnerGuess] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);

  const handleLock = () => {
    if (!statement1.trim() || !statement2.trim() || !statement3.trim()) {
      Alert.alert('Incomplete', 'Please fill in all 3 statements!');
      return;
    }
    if (lieIndex === null) {
      Alert.alert('Pick The Lie', 'Please select which of the three is your secret lie!');
      return;
    }
    setLocked(true);
    try { Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success); } catch {}
  };

  const handlePartnerGuess = (idx: number) => {
    try { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium); } catch {}
    setPartnerGuess(idx);
    setRevealed(true);
  };

  const isLieCaught = partnerGuess === lieIndex;

  return (
    <GradientContainer variant="light">
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.topBar}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <Text style={styles.backBtnText}>‹ Back</Text>
          </TouchableOpacity>
          <Text style={[typography.h3, styles.title]}>Two Truths & A Lie</Text>
          <Badge label="DECEPTION" variant="lavender" />
        </View>

        {!locked ? (
          <GlassCard style={styles.card} variant="glow">
            <Badge label="SETUP YOUR 3 STATEMENTS" variant="primary" />
            <Text style={[typography.h3, styles.cardTitle]}>
              Enter 2 true stories & 1 convincing lie!
            </Text>
            <Text style={[typography.bodySmall, styles.cardSub]}>
              Tap the radio button next to the one that is your secret lie.
            </Text>

            <View style={styles.statementRow}>
              <TouchableOpacity
                onPress={() => setLieIndex(0)}
                style={[styles.radio, lieIndex === 0 && styles.radioActive]}
              >
                {lieIndex === 0 && <View style={styles.radioInner} />}
              </TouchableOpacity>
              <TextInput
                placeholder="Statement #1"
                placeholderTextColor={colors.light.textTertiary}
                value={statement1}
                onChangeText={setStatement1}
                style={[styles.input, { flex: 1 }]}
              />
            </View>

            <View style={styles.statementRow}>
              <TouchableOpacity
                onPress={() => setLieIndex(1)}
                style={[styles.radio, lieIndex === 1 && styles.radioActive]}
              >
                {lieIndex === 1 && <View style={styles.radioInner} />}
              </TouchableOpacity>
              <TextInput
                placeholder="Statement #2"
                placeholderTextColor={colors.light.textTertiary}
                value={statement2}
                onChangeText={setStatement2}
                style={[styles.input, { flex: 1 }]}
              />
            </View>

            <View style={styles.statementRow}>
              <TouchableOpacity
                onPress={() => setLieIndex(2)}
                style={[styles.radio, lieIndex === 2 && styles.radioActive]}
              >
                {lieIndex === 2 && <View style={styles.radioInner} />}
              </TouchableOpacity>
              <TextInput
                placeholder="Statement #3"
                placeholderTextColor={colors.light.textTertiary}
                value={statement3}
                onChangeText={setStatement3}
                style={[styles.input, { flex: 1 }]}
              />
            </View>

            <Button
              title="Lock & Pass To Partner 🕵️"
              onPress={handleLock}
              style={{ marginTop: spacing.lg, width: '100%' }}
            />
          </GlassCard>
        ) : (
          <GlassCard style={styles.card} variant="glow">
            <Badge label="PARTNER'S TURN" variant="primary" />
            <Text style={[typography.h3, styles.cardTitle]}>Spot The Lie!</Text>
            <Text style={[typography.bodySmall, styles.cardSub]}>
              Two of these are completely true. Tap the one you think is the fabrication!
            </Text>

            {[statement1, statement2, statement3].map((st, i) => (
              <TouchableOpacity
                key={i}
                activeOpacity={0.8}
                disabled={revealed}
                onPress={() => handlePartnerGuess(i)}
                style={styles.guessBtn}
              >
                <GlassCard
                  style={[
                    styles.guessCard,
                    revealed && i === lieIndex && styles.correctLieCard,
                    revealed && partnerGuess === i && i !== lieIndex && styles.wrongLieCard,
                  ]}
                >
                  <Text style={styles.statementNum}>#{i + 1}</Text>
                  <Text style={[typography.bodyMedium, styles.statementText]}>{st}</Text>
                  {revealed && i === lieIndex && (
                    <Text style={styles.lieTag}>👈 THIS WAS THE LIE!</Text>
                  )}
                </GlassCard>
              </TouchableOpacity>
            ))}

            {revealed && (
              <View style={styles.revealBox}>
                <Text style={styles.revealEmoji}>{isLieCaught ? '🎯 CAUGHT RED-HANDED!' : '🎭 FOOLED YOU!'}</Text>
                <Text style={[typography.body, styles.revealText]}>
                  {isLieCaught
                    ? "Your partner's radar is infallible! They detected the lie immediately!"
                    : "Masterclass deception! That lie was too believable!"}
                </Text>
                <Button
                  title="Play Again"
                  onPress={() => {
                    setStatement1('');
                    setStatement2('');
                    setStatement3('');
                    setLieIndex(null);
                    setLocked(false);
                    setPartnerGuess(null);
                    setRevealed(false);
                  }}
                  style={{ marginTop: spacing.md, width: '100%' }}
                />
              </View>
            )}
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
  card: {
    padding: spacing.xl,
    alignItems: 'center',
  },
  cardTitle: {
    color: colors.light.text,
    marginTop: spacing.xs,
  },
  cardSub: {
    color: colors.light.textSecondary,
    marginBottom: spacing.md,
    textAlign: 'center',
  },
  statementRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    width: '100%',
    marginBottom: spacing.sm,
  },
  radio: {
    width: 26,
    height: 26,
    borderRadius: 13,
    borderWidth: 2,
    borderColor: colors.light.border,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
  },
  radioActive: {
    borderColor: colors.light.primary,
  },
  radioInner: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: colors.light.primary,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderRadius: borderRadius.md,
    borderWidth: 1.5,
    borderColor: colors.light.border,
    padding: spacing.md,
    fontSize: 15,
    color: colors.light.text,
  },
  guessBtn: {
    width: '100%',
    marginBottom: spacing.sm,
  },
  guessCard: {
    padding: spacing.md,
  },
  correctLieCard: {
    borderColor: colors.light.primary,
    borderWidth: 2,
    backgroundColor: 'rgba(255, 235, 245, 0.95)',
  },
  wrongLieCard: {
    borderColor: colors.light.error,
    borderWidth: 2,
  },
  statementNum: {
    fontSize: 11,
    color: colors.light.primaryDark,
    fontWeight: '800',
  },
  statementText: {
    color: colors.light.text,
    marginTop: 2,
  },
  lieTag: {
    color: colors.light.primaryDark,
    fontWeight: '800',
    fontSize: 11,
    marginTop: 4,
  },
  revealBox: {
    alignItems: 'center',
    marginTop: spacing.md,
    width: '100%',
  },
  revealEmoji: {
    fontSize: 18,
    fontWeight: '800',
    color: colors.light.primaryDark,
    marginBottom: 4,
  },
  revealText: {
    color: colors.light.text,
    textAlign: 'center',
  },
});
