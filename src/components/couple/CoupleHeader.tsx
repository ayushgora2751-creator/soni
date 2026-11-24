import React from 'react';
import { StyleSheet, View, Text } from 'react-native';
import { Avatar } from '../common/Avatar';
import { InteractiveHeart } from '../animations/InteractiveHeart';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing } from '../../theme/spacing';

interface CoupleHeaderProps {
  userDisplayName?: string;
  userAvatar?: string | null;
  partnerDisplayName?: string;
  partnerAvatar?: string | null;
  daysTogetherCount?: number;
  onHeartTap?: () => void;
}

export const CoupleHeader: React.FC<CoupleHeaderProps> = ({
  userDisplayName = 'You',
  userAvatar,
  partnerDisplayName = 'Partner',
  partnerAvatar,
  daysTogetherCount = 100,
  onHeartTap,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.avatarRow}>
        <View style={styles.partnerContainer}>
          <Avatar
            uri={userAvatar}
            name={userDisplayName}
            size={68}
            borderColor={colors.light.primary}
          />
          <Text style={[typography.bodyMedium, styles.nameText]} numberOfLines={1}>
            {userDisplayName}
          </Text>
        </View>

        <InteractiveHeart onTap={onHeartTap} />

        <View style={styles.partnerContainer}>
          <Avatar
            uri={partnerAvatar}
            name={partnerDisplayName}
            size={68}
            borderColor={colors.light.lavender}
          />
          <Text style={[typography.bodyMedium, styles.nameText]} numberOfLines={1}>
            {partnerDisplayName}
          </Text>
        </View>
      </View>

      <View style={styles.counterBox}>
        <Text style={[typography.counter, styles.counterNumber]}>
          {daysTogetherCount}
        </Text>
        <Text style={[typography.caption, styles.counterLabel]}>
          DAYS OF LOVE
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingVertical: spacing.md,
  },
  avatarRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    width: '100%',
    paddingHorizontal: spacing.lg,
  },
  partnerContainer: {
    alignItems: 'center',
    maxWidth: 90,
  },
  nameText: {
    color: colors.light.text,
    fontWeight: '700',
    marginTop: spacing.xs,
    textAlign: 'center',
  },
  counterBox: {
    alignItems: 'center',
    marginTop: spacing.sm,
  },
  counterNumber: {
    color: colors.light.primaryDark,
  },
  counterLabel: {
    color: colors.light.textSecondary,
    letterSpacing: 2,
    fontWeight: '700',
  },
});
