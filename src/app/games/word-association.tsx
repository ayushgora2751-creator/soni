import React, { useState } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, ScrollView, TextInput } from 'react-native';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { GradientContainer } from '../../components/common/GradientContainer';
import { GlassCard } from '../../components/common/GlassCard';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing, borderRadius } from '../../theme/spacing';

const SEED_WORDS = ['FOREVER', 'SUNSET', 'WHISPER', 'COZY', 'PROMISE', 'SANCTUARY', 'LAUGHTER'];

export default function WordAssociationScreen() {
  const router = useRouter();
  const [currentWordIdx, setCurrentWordIdx] = useState(0);
  const [response, setResponse] = useState('');
  const [chain, setChain] = useState<{ seed: string; association: string }[]>([]);

  const seed = SEED_WORDS[currentWordIdx];

  const handleNextWord = () => {
    if (!response.trim()) return;
    try { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); } catch {}
    setChain(prev => [...prev, { seed, association: response.trim() }]);
    setResponse('');

    if (currentWordIdx < SEED_WORDS.length - 1) {
      setCurrentWordIdx(i => i + 1);
    }
  };

  return (
    <GradientContainer variant="light">
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.topBar}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <Text style={styles.backBtnText}>‹ Back</Text>
          </TouchableOpacity>
          <Text style={[typography.h3, styles.title]}>Word Association</Text>
          <Badge label={`${currentWordIdx + 1} / ${SEED_WORDS.length}`} variant="primary" />
        </View>

        <GlassCard style={styles.card} variant="glow">
          <Badge label="FIRST THOUGHT THAT COMES TO MIND" variant="lavender" />
          <Text style={styles.seedText}>{seed}</Text>

          <TextInput
            placeholder="Type the 1st word you think of..."
            placeholderTextColor={colors.light.textTertiary}
            value={response}
            onChangeText={setResponse}
            style={styles.input}
          />

          <Button
            title="Next Word Link 🔗"
            onPress={handleNextWord}
            style={{ marginTop: spacing.md, width: '100%' }}
          />
        </GlassCard>

        {chain.length > 0 && (
          <GlassCard style={[styles.card, { marginTop: spacing.lg }]}>
            <Text style={[typography.caption, { color: colors.light.textSecondary, marginBottom: 8 }]}>
              ASSOCIATION CHAIN
            </Text>
            {chain.map((c, i) => (
              <View key={i} style={styles.chainRow}>
                <Text style={styles.seedPart}>{c.seed}</Text>
                <Text style={styles.arrow}>➔</Text>
                <Text style={styles.assocPart}>{c.association}</Text>
              </View>
            ))}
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
  seedText: {
    fontSize: 32,
    fontWeight: '800',
    color: colors.light.primaryDark,
    letterSpacing: 3,
    marginVertical: spacing.xl,
  },
  input: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: borderRadius.md,
    borderWidth: 1.5,
    borderColor: colors.light.border,
    padding: spacing.md,
    fontSize: 16,
    color: colors.light.text,
    textAlign: 'center',
    fontWeight: '700',
  },
  chainRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingVertical: 4,
  },
  seedPart: {
    fontSize: 13,
    color: colors.light.textSecondary,
    fontWeight: '700',
  },
  arrow: {
    fontSize: 12,
    color: colors.light.primary,
  },
  assocPart: {
    fontSize: 14,
    color: colors.light.text,
    fontWeight: '700',
  },
});
