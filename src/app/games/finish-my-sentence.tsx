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

const PROMPTS = [
  "When I look at you across a crowded room, I secretly think...",
  "The thing that makes me feel safest in our relationship is...",
  "If we could freeze one exact moment in time forever, it would be when we...",
  "You make me laugh hardest whenever you...",
  "Our next big adventure together has got to be...",
];

export default function FinishMySentenceScreen() {
  const router = useRouter();
  const [index, setIndex] = useState(0);
  const [partnerCompletion, setPartnerCompletion] = useState('');
  const [history, setHistory] = useState<{ prompt: string; completion: string }[]>([]);

  const current = PROMPTS[index];

  const handleSave = () => {
    if (!partnerCompletion.trim()) return;
    try { Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success); } catch {}
    setHistory(prev => [...prev, { prompt: current, completion: partnerCompletion.trim() }]);
    setPartnerCompletion('');

    if (index < PROMPTS.length - 1) {
      setIndex(i => i + 1);
    }
  };

  return (
    <GradientContainer variant="light">
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.topBar}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <Text style={styles.backBtnText}>‹ Back</Text>
          </TouchableOpacity>
          <Text style={[typography.h3, styles.title]}>Finish My Sentence</Text>
          <Badge label={`${index + 1} / ${PROMPTS.length}`} variant="primary" />
        </View>

        <GlassCard style={styles.card} variant="glow">
          <Badge label="INCOMPLETE SENTENCE" variant="lavender" />
          <Text style={[typography.h2, styles.promptText]}>"{current}"</Text>

          <TextInput
            placeholder="Complete the thought with your heart..."
            placeholderTextColor={colors.light.textTertiary}
            multiline
            numberOfLines={4}
            value={partnerCompletion}
            onChangeText={setPartnerCompletion}
            style={styles.input}
          />

          <Button
            title="Complete & Send To Partner 💌"
            onPress={handleSave}
            style={{ marginTop: spacing.md, width: '100%' }}
          />
        </GlassCard>

        {history.length > 0 && (
          <GlassCard style={[styles.card, { marginTop: spacing.lg }]}>
            <Text style={[typography.caption, { color: colors.light.textSecondary, marginBottom: 8 }]}>
              COMPLETED SENTENCES VAULT
            </Text>
            {history.map((item, idx) => (
              <View key={idx} style={styles.historyItem}>
                <Text style={styles.historyPrompt}>{item.prompt}</Text>
                <Text style={styles.historyCompletion}>— "{item.completion}"</Text>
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
  promptText: {
    color: colors.light.text,
    textAlign: 'center',
    marginVertical: spacing.lg,
    fontStyle: 'italic',
    lineHeight: 32,
  },
  input: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: borderRadius.lg,
    borderWidth: 1.5,
    borderColor: colors.light.border,
    padding: spacing.md,
    fontSize: 15,
    color: colors.light.text,
    textAlignVertical: 'top',
    minHeight: 100,
  },
  historyItem: {
    width: '100%',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: colors.light.borderLight,
  },
  historyPrompt: {
    fontSize: 13,
    color: colors.light.textSecondary,
    fontStyle: 'italic',
  },
  historyCompletion: {
    fontSize: 14,
    color: colors.light.primaryDark,
    fontWeight: '700',
    marginTop: 2,
  },
});
