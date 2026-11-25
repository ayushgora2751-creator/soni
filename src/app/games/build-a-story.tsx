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

export default function BuildAStoryScreen() {
  const router = useRouter();
  const [sentences, setSentences] = useState<{ author: 'You' | 'Partner'; text: string }[]>([
    { author: 'You', text: 'It started on a stormy Tuesday evening when the cafe lost all power.' },
    { author: 'Partner', text: 'A single candle flickered on the table between us as we shared our favorite songs.' },
  ]);
  const [currentSentence, setCurrentSentence] = useState('');
  const [turn, setTurn] = useState<'You' | 'Partner'>('You');

  const handleAddSentence = () => {
    if (!currentSentence.trim()) return;
    try { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); } catch {}
    setSentences(prev => [...prev, { author: turn, text: currentSentence.trim() }]);
    setCurrentSentence('');
    setTurn(t => (t === 'You' ? 'Partner' : 'You'));
  };

  return (
    <GradientContainer variant="light">
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.topBar}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <Text style={styles.backBtnText}>‹ Back</Text>
          </TouchableOpacity>
          <Text style={[typography.h3, styles.title]}>Build A Story</Text>
          <Badge label="CO-AUTHORED" variant="primary" />
        </View>

        {/* Story Scroll Paper */}
        <GlassCard style={styles.storyCard} variant="glow">
          <Badge label="OUR SHARED TALE" variant="lavender" />
          <View style={styles.paper}>
            {sentences.map((s, i) => (
              <View key={i} style={styles.sentenceBlock}>
                <Text style={styles.authorBadge}>
                  {s.author === 'You' ? '👸 You' : '🤴 Partner'}:
                </Text>
                <Text style={[typography.romantic, styles.storyText]}>"{s.text}"</Text>
              </View>
            ))}
          </View>
        </GlassCard>

        {/* Input Box */}
        <GlassCard style={[styles.storyCard, { marginTop: spacing.md }]}>
          <Text style={[typography.caption, { color: colors.light.textSecondary, marginBottom: 4 }]}>
            {turn === 'You' ? "YOUR TURN TO ADD A SENTENCE" : "PARTNER'S TURN"}
          </Text>
          <TextInput
            placeholder="Add the next sentence to our story..."
            placeholderTextColor={colors.light.textTertiary}
            multiline
            numberOfLines={3}
            value={currentSentence}
            onChangeText={setCurrentSentence}
            style={styles.input}
          />
          <Button
            title="Append to Story ✍️"
            onPress={handleAddSentence}
            style={{ marginTop: spacing.sm, width: '100%' }}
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
  storyCard: {
    padding: spacing.lg,
  },
  paper: {
    marginTop: spacing.sm,
    gap: spacing.sm,
  },
  sentenceBlock: {
    borderBottomWidth: 1,
    borderBottomColor: colors.light.borderLight,
    paddingBottom: 6,
  },
  authorBadge: {
    fontSize: 11,
    fontWeight: '800',
    color: colors.light.primaryDark,
    marginBottom: 2,
  },
  storyText: {
    color: colors.light.text,
    fontSize: 15,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderRadius: borderRadius.md,
    borderWidth: 1.5,
    borderColor: colors.light.border,
    padding: spacing.md,
    fontSize: 15,
    color: colors.light.text,
    textAlignVertical: 'top',
    minHeight: 80,
  },
});
