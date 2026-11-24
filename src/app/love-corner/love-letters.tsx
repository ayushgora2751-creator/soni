import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Modal,
} from 'react-native';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { GradientContainer } from '../../components/common/GradientContainer';
import { GlassCard } from '../../components/common/GlassCard';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing, borderRadius } from '../../theme/spacing';

const MOODS = [
  'romantic',
  'sweet',
  'emotional',
  'playful',
  'deep',
  'apologetic',
  'anniversary',
  'birthday',
] as const;

export default function LoveLettersScreen() {
  const router = useRouter();
  const [selectedMood, setSelectedMood] = useState<string>('romantic');
  const [customPrompt, setCustomPrompt] = useState('');
  const [generatedLetter, setGeneratedLetter] = useState(
    "My dearest love,\n\nFrom the moment you came into my world, ordinary moments turned into quiet miracles. Your smile is my daily sunrise, and your hand in mine makes everywhere feel like home.\n\nThank you for loving me with patience, laughter, and grace.\n\nForever yours,\nAlex"
  );
  const [isReadingLetter, setIsReadingLetter] = useState(false);

  const handleGenerateAI = () => {
    try { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium); } catch {}
    setGeneratedLetter(
      `My love,\n\nThinking of you today filled my chest with the sweetest calm. Every day with you is a gift I never take for granted. I adore who you are and everything we are building together.\n\nAlways and completely,\nAlex`
    );
  };

  const openLetterEnvelope = () => {
    try { Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success); } catch {}
    setIsReadingLetter(true);
  };

  return (
    <GradientContainer variant="light">
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.topBar}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <Text style={styles.backBtnText}>‹ Back</Text>
          </TouchableOpacity>
          <Text style={[typography.h3, styles.title]}>Love Letters</Text>
          <Badge label="WAX SEAL VAULT" variant="primary" />
        </View>

        {/* Envelope Preview */}
        <TouchableOpacity activeOpacity={0.85} onPress={openLetterEnvelope}>
          <GlassCard style={styles.envelopeCard} variant="glow">
            <Text style={styles.waxSeal}>💌 🔏</Text>
            <Text style={[typography.h3, styles.envelopeTitle]}>
              A Letter Awaits You
            </Text>
            <Text style={[typography.bodySmall, styles.envelopeSub]}>
              Tap the wax seal to unfold and read with love
            </Text>
          </GlassCard>
        </TouchableOpacity>

        {/* Generator Section */}
        <GlassCard style={styles.editorCard}>
          <Text style={[typography.h4, styles.editorTitle]}>
            Write or AI-Generate a Letter
          </Text>

          {/* Mood Picker */}
          <Text style={[typography.caption, styles.label]}>LETTER MOOD</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.moodRow}>
            {MOODS.map(m => (
              <TouchableOpacity
                key={m}
                onPress={() => setSelectedMood(m)}
                style={[styles.moodChip, selectedMood === m && styles.moodChipActive]}
              >
                <Text style={[styles.moodText, selectedMood === m && styles.moodTextActive]}>
                  {m.toUpperCase()}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          <Button
            title="Generate With AI ✨"
            variant="secondary"
            size="sm"
            onPress={handleGenerateAI}
            style={{ marginTop: spacing.sm, alignSelf: 'flex-start' }}
          />

          <TextInput
            multiline
            numberOfLines={8}
            value={generatedLetter}
            onChangeText={setGeneratedLetter}
            style={styles.letterInput}
          />

          <Button
            title="Seal & Send To Partner 💌"
            onPress={() => alert('Letter sealed and safely delivered to your partner!')}
            style={{ marginTop: spacing.md }}
          />
        </GlassCard>
      </ScrollView>

      {/* Letter Reading Modal */}
      <Modal visible={isReadingLetter} transparent animationType="slide">
        <View style={styles.modalBg}>
          <View style={styles.parchment}>
            <Text style={styles.parchmentWax}>💌</Text>
            <ScrollView>
              <Text style={[typography.romantic, styles.parchmentText]}>
                {generatedLetter}
              </Text>
            </ScrollView>
            <Button
              title="Close Letter"
              variant="outline"
              size="sm"
              onPress={() => setIsReadingLetter(false)}
              style={{ marginTop: spacing.md }}
            />
          </View>
        </View>
      </Modal>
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
  envelopeCard: {
    alignItems: 'center',
    padding: spacing.xl,
    backgroundColor: 'rgba(255, 240, 248, 0.95)',
    marginBottom: spacing.lg,
  },
  waxSeal: {
    fontSize: 48,
    marginBottom: spacing.xs,
  },
  envelopeTitle: {
    color: colors.light.text,
  },
  envelopeSub: {
    color: colors.light.textSecondary,
    marginTop: 4,
  },
  editorCard: {
    padding: spacing.lg,
  },
  editorTitle: {
    color: colors.light.text,
  },
  label: {
    color: colors.light.textSecondary,
    marginTop: spacing.md,
    marginBottom: 4,
  },
  moodRow: {
    flexDirection: 'row',
    marginBottom: spacing.xs,
  },
  moodChip: {
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 16,
    backgroundColor: colors.light.surfaceSecondary,
    marginRight: 6,
  },
  moodChipActive: {
    backgroundColor: colors.light.primary,
  },
  moodText: {
    fontSize: 10,
    fontWeight: '700',
    color: colors.light.textSecondary,
  },
  moodTextActive: {
    color: '#FFFFFF',
  },
  letterInput: {
    backgroundColor: '#FFFFFF',
    borderRadius: borderRadius.md,
    borderWidth: 1.5,
    borderColor: colors.light.border,
    padding: spacing.md,
    fontSize: 15,
    lineHeight: 22,
    marginTop: spacing.md,
    textAlignVertical: 'top',
    minHeight: 160,
    color: colors.light.text,
  },
  modalBg: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.75)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.xl,
  },
  parchment: {
    backgroundColor: '#FFFDF9',
    borderRadius: borderRadius.xl,
    padding: spacing.xl,
    width: '100%',
    maxHeight: '80%',
    borderWidth: 1,
    borderColor: '#E8DCB8',
  },
  parchmentWax: {
    fontSize: 32,
    alignSelf: 'center',
    marginBottom: spacing.sm,
  },
  parchmentText: {
    color: '#3B2E2A',
    fontSize: 16,
    lineHeight: 26,
  },
});
