import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { GradientContainer } from '../../components/common/GradientContainer';
import { GlassCard } from '../../components/common/GlassCard';
import { Avatar } from '../../components/common/Avatar';
import { Button } from '../../components/common/Button';
import { Input } from '../../components/common/Input';
import { useAuth } from '../../features/auth/providers/AuthProvider';
import { useCouple } from '../../features/couples/providers/CoupleProvider';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing } from '../../theme/spacing';

export default function ProfileScreen() {
  const router = useRouter();
  const { profile, signOut, updateProfile } = useAuth();
  const { couple, partner, disconnectCouple } = useCouple();

  const [displayName, setDisplayName] = useState(profile?.display_name || '');
  const [nickname, setNickname] = useState(profile?.nickname || '');
  const [anniversary, setAnniversary] = useState(profile?.anniversary || '2022-10-15');
  const [isEditing, setIsEditing] = useState(false);

  const handleSave = async () => {
    await updateProfile({
      display_name: displayName,
      nickname,
      anniversary,
    });
    setIsEditing(false);
    Alert.alert('Saved', 'Your profile details have been updated!');
  };

  const handleSignOut = async () => {
    await signOut();
    router.replace('/(auth)/welcome');
  };

  const handleDisconnect = () => {
    Alert.alert(
      'Disconnect Partner',
      'Are you sure you want to unlink your couple space? Your memories will remain safe.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Disconnect',
          style: 'destructive',
          onPress: async () => {
            await disconnectCouple();
            router.replace('/(auth)/couple-connect');
          },
        },
      ]
    );
  };

  return (
    <GradientContainer variant="light">
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.header}>
          <Text style={[typography.h2, styles.title]}>Profile & Settings</Text>
        </View>

        {/* User Card */}
        <GlassCard style={styles.userCard}>
          <View style={styles.avatarRow}>
            <Avatar
              uri={profile?.avatar_url}
              name={profile?.display_name}
              size={80}
            />
            <View style={styles.userInfo}>
              <Text style={[typography.h3, styles.userName]}>
                {profile?.display_name || 'Alex'}
              </Text>
              <Text style={[typography.bodySmall, styles.userNick]}>
                "{profile?.nickname || 'Sweetheart'}"
              </Text>
              <Text style={[typography.caption, { color: colors.light.textSecondary }]}>
                Member since {new Date(profile?.created_at || Date.now()).getFullYear()}
              </Text>
            </View>
          </View>
        </GlassCard>

        {/* Connected Partner Card */}
        <GlassCard style={styles.partnerCard}>
          <Text style={[typography.caption, styles.sectionTitle]}>CONNECTED PARTNER</Text>
          <View style={styles.partnerRow}>
            <Avatar
              uri={partner?.avatar_url}
              name={partner?.display_name}
              size={56}
              borderColor={colors.light.lavender}
            />
            <View style={{ flex: 1 }}>
              <Text style={[typography.bodyMedium, styles.partnerName]}>
                {partner?.display_name || 'Jordan'}
              </Text>
              <Text style={[typography.caption, { color: colors.light.textSecondary }]}>
                Together in: {couple?.name || 'Our Space'}
              </Text>
            </View>
            <TouchableOpacity onPress={handleDisconnect}>
              <Text style={styles.unlinkText}>Unlink</Text>
            </TouchableOpacity>
          </View>
        </GlassCard>

        {/* Editable Details */}
        <GlassCard style={styles.settingsCard}>
          <View style={styles.settingsHeader}>
            <Text style={[typography.h4, styles.sectionHeader]}>Relationship Details</Text>
            <TouchableOpacity onPress={() => setIsEditing(!isEditing)}>
              <Text style={styles.editToggle}>{isEditing ? 'Cancel' : 'Edit'}</Text>
            </TouchableOpacity>
          </View>

          {isEditing ? (
            <View style={{ marginTop: spacing.sm }}>
              <Input
                label="Display Name"
                value={displayName}
                onChangeText={setDisplayName}
              />
              <Input
                label="Preferred Nickname"
                value={nickname}
                onChangeText={setNickname}
              />
              <Input
                label="Relationship Anniversary (YYYY-MM-DD)"
                value={anniversary}
                onChangeText={setAnniversary}
              />
              <Button title="Save Changes" onPress={handleSave} />
            </View>
          ) : (
            <View style={styles.detailsList}>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Anniversary</Text>
                <Text style={styles.detailValue}>{anniversary}</Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Communication Style</Text>
                <Text style={styles.detailValue}>Sweet & Romantic</Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Dark Mode</Text>
                <Text style={styles.detailValue}>System Default</Text>
              </View>
            </View>
          )}
        </GlassCard>

        {/* Actions */}
        <View style={styles.actionSection}>
          <Button
            title="Sign Out"
            variant="outline"
            onPress={handleSignOut}
            style={styles.signOutBtn}
          />
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>
    </GradientContainer>
  );
}

const styles = StyleSheet.create({
  scroll: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
  },
  header: {
    marginBottom: spacing.md,
  },
  title: {
    color: colors.light.text,
  },
  userCard: {
    marginBottom: spacing.md,
  },
  avatarRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    color: colors.light.text,
  },
  userNick: {
    color: colors.light.primaryDark,
    fontStyle: 'italic',
    marginVertical: 2,
  },
  partnerCard: {
    marginBottom: spacing.md,
  },
  sectionTitle: {
    color: colors.light.textSecondary,
    letterSpacing: 1.5,
    marginBottom: spacing.xs,
  },
  partnerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  partnerName: {
    color: colors.light.text,
    fontWeight: '700',
  },
  unlinkText: {
    color: colors.light.error,
    fontWeight: '600',
    fontSize: 13,
  },
  settingsCard: {
    marginBottom: spacing.lg,
  },
  settingsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionHeader: {
    color: colors.light.text,
  },
  editToggle: {
    color: colors.light.primaryDark,
    fontWeight: '700',
  },
  detailsList: {
    marginTop: spacing.md,
    gap: spacing.sm,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 6,
    borderBottomWidth: 1,
    borderBottomColor: colors.light.borderLight,
  },
  detailLabel: {
    color: colors.light.textSecondary,
    fontSize: 14,
  },
  detailValue: {
    color: colors.light.text,
    fontWeight: '600',
    fontSize: 14,
  },
  actionSection: {
    marginTop: spacing.sm,
  },
  signOutBtn: {
    width: '100%',
  },
});
