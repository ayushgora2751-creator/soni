import React, { useState } from 'react';
import { StyleSheet, View, Text, ScrollView, TouchableOpacity, TextInput, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { GradientContainer } from '../../components/common/GradientContainer';
import { GlassCard } from '../../components/common/GlassCard';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing, borderRadius } from '../../theme/spacing';

export default function DailyChallengeScreen() {
  const router = useRouter();
  const [response, setResponse] = useState('');
  const [completed, setCompleted] = useState(false);

  const handleSubmit = () => {
    if (!response.trim()) {
      Alert.alert('Empty Challenge', 'Please write a loving note or answer for your partner!');
      return;
    }
    setCompleted(true);
  };

  return (
    <GradientContainer variant="light">
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.topBar}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <Text style={styles.backBtnText}>‹ Back</Text>
          </TouchableOpacity>
          <Text style={[typography.h3, styles.title]}>Daily Challenge</Text>
          <Badge label="STREAK: 7 DAYS 🔥" variant="primary" />
        </View>

        <GlassCard style={styles.challengeCard} variant="glow">
          <Badge label="TODAY'S INTIMACY PROMPT" variant="lavender" />
          <Text style={[typography.h2, styles.challengeTitle]}>
            Three Little Appreciations
          </Text>
          <Text style={[typography.body, styles.challengeDesc]}>
            Write down three specific little moments this week where your partner did something sweet, funny, or thoughtful that you quietly appreciated.
          </Text>

          {!completed ? (
            <View style={{ width: '100%', marginTop: spacing.md }}>
              <TextInput
                placeholder="1. The way you made my morning tea...&#10;2. How you smiled when our favorite song played...&#10;3. Giving me a reassuring hug before my meeting..."
                placeholderTextColor={colors.light.textTertiary}
                multiline
                numberOfLines={6}
                value={response}
                onChangeText={setResponse}
                style={styles.textInput}
              />
              <Button
                title="Send to Partner's Heart 💖"
                onPress={handleSubmit}
                style={{ marginTop: spacing.md }}
              />
            </View>
          ) : (
            <View style={styles.completedBox}>
              <Text style={styles.checkIcon}>✅</Text>
              <Text style={[typography.h3, styles.completedTitle]}>
                Challenge Completed!
              </Text>
              <Text style={[typography.bodySmall, styles.completedDesc]}>
                Your partner has been notified! When they complete their challenge today, your streak will advance to 8 days.
              </Text>
              <Button
                title="Back to Our Space"
                variant="outline"
                onPress={() => router.replace('/(tabs)')}
                style={{ marginTop: spacing.md }}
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
  challengeCard: {
    padding: spacing.xl,
  },
  challengeTitle: {
    color: colors.light.text,
    marginVertical: spacing.xs,
  },
  challengeDesc: {
    color: colors.light.textSecondary,
    lineHeight: 22,
  },
  textInput: {
    backgroundColor: '#FFFFFF',
    borderRadius: borderRadius.lg,
    borderWidth: 1.5,
    borderColor: colors.light.border,
    padding: spacing.md,
    color: colors.light.text,
    fontSize: 15,
    textAlignVertical: 'top',
    minHeight: 120,
  },
  completedBox: {
    alignItems: 'center',
    padding: spacing.lg,
    backgroundColor: colors.light.successLight,
    borderRadius: borderRadius.xl,
    marginTop: spacing.md,
    width: '100%',
  },
  checkIcon: {
    fontSize: 40,
    marginBottom: spacing.xs,
  },
  completedTitle: {
    color: colors.light.success,
  },
  completedDesc: {
    color: colors.light.text,
    textAlign: 'center',
    marginTop: 4,
  },
});
