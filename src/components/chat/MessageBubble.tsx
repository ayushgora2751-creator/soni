import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { ChatMessage, MessageReaction } from '../../services/chat/types';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing, borderRadius } from '../../theme/spacing';
import { AnimeWallpaper } from '../../theme/animeThemes';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

interface MessageBubbleProps {
  message: ChatMessage;
  isMe: boolean;
  onLongPress: (message: ChatMessage) => void;
  onLovePopTap?: (popType: string) => void;
  wallpaper: AnimeWallpaper;
}

export const MessageBubble: React.FC<MessageBubbleProps> = ({
  message,
  isMe,
  onLongPress,
  onLovePopTap,
  wallpaper,
}) => {
  const router = useRouter();

  const handlePress = () => {
    if (message.messageType === 'love_pop' && onLovePopTap) {
      const popType = message.metadata?.popType || 'kiss_burst';
      onLovePopTap(popType);
    } else if (message.messageType === 'game_invite' && message.metadata?.gameRoute) {
      try { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium); } catch {}
      router.push(message.metadata.gameRoute as any);
    }
  };

  const renderStatus = () => {
    if (!isMe) return null;
    if (message.status === 'read') return <Text style={styles.statusRead}>💖</Text>;
    if (message.status === 'delivered') return <Text style={styles.statusTick}>✓✓</Text>;
    if (message.status === 'sent') return <Text style={styles.statusTick}>✓</Text>;
    return <Text style={styles.statusPending}>⋯</Text>;
  };

  const renderContent = () => {
    // 1. Interactive Love Pop Bubble
    if (message.messageType === 'love_pop') {
      const popType = message.metadata?.popType || 'kiss_burst';
      const icons: Record<string, string> = {
        kiss_burst: '💋',
        heart_shower: '💖',
        cuddle_hug: '🫂',
        love_bomb: '💣💥',
        sparkle_touch: '✨',
      };
      return (
        <TouchableOpacity activeOpacity={0.8} onPress={handlePress} style={styles.lovePopBox}>
          <View style={styles.lovePopIconCircle}>
            <Text style={styles.lovePopIcon}>{icons[popType] || '💖'}</Text>
          </View>
          <View style={styles.lovePopInfo}>
            <Text style={styles.lovePopTitle}>ROMANTIC LOVE POP</Text>
            <Text style={styles.lovePopMessage}>{message.content}</Text>
            <Text style={styles.lovePopHint}>Tap to trigger animated burst ✨</Text>
          </View>
        </TouchableOpacity>
      );
    }

    // 2. In-Chat Game Invitation Card
    if (message.messageType === 'game_invite') {
      const { gameTitle, gameIcon } = message.metadata || {};
      return (
        <TouchableOpacity activeOpacity={0.85} onPress={handlePress} style={styles.gameInviteCard}>
          <View style={styles.gameInviteHeader}>
            <Text style={styles.gameInviteTag}>🎮 COUPLE GAME CHALLENGE</Text>
          </View>
          <View style={styles.gameInviteBody}>
            <View style={styles.gameIconCircle}>
              <Text style={styles.gameInviteIcon}>{gameIcon || '🎲'}</Text>
            </View>
            <View style={styles.gameInviteTextCol}>
              <Text style={styles.gameInviteTitle}>{gameTitle || 'Couple Game'}</Text>
              <Text style={styles.gameInviteSub}>Your partner challenged you!</Text>
            </View>
          </View>
          <View style={styles.gamePlayButton}>
            <Text style={styles.gamePlayButtonText}>Accept & Play Now →</Text>
          </View>
        </TouchableOpacity>
      );
    }

    // 3. Normal Text Bubble
    return <Text style={styles.bubbleText}>{message.content}</Text>;
  };

  const renderReactions = () => {
    if (!message.reactions || message.reactions.length === 0) return null;

    // Group reactions by emoji
    const counts: Record<string, number> = {};
    message.reactions.forEach((r) => {
      counts[r.reaction] = (counts[r.reaction] || 0) + 1;
    });

    return (
      <View style={[styles.reactionPillsRow, isMe ? styles.reactionsRight : styles.reactionsLeft]}>
        {Object.entries(counts).map(([emoji, count]) => (
          <View key={emoji} style={styles.reactionPill}>
            <Text style={styles.reactionEmoji}>{emoji}</Text>
            {count > 1 && <Text style={styles.reactionCount}>{count}</Text>}
          </View>
        ))}
      </View>
    );
  };

  return (
    <View style={[styles.bubbleWrapper, isMe ? styles.wrapperMe : styles.wrapperPartner]}>
      <TouchableOpacity
        activeOpacity={0.9}
        onLongPress={() => onLongPress(message)}
        onPress={handlePress}
        style={[
          styles.bubbleContainer,
          isMe
            ? [styles.bubbleMe, { backgroundColor: wallpaper.bubbleMe }]
            : [styles.bubblePartner, { backgroundColor: wallpaper.bubblePartner }],
        ]}
      >
        {renderContent()}

        {/* Timestamp and Delivery Status Row */}
        <View style={styles.metaRow}>
          <Text style={styles.timestamp}>
            {new Date(message.createdAt).toLocaleTimeString([], {
              hour: '2-digit',
              minute: '2-digit',
            })}
          </Text>
          {renderStatus()}
        </View>
      </TouchableOpacity>

      {renderReactions()}
    </View>
  );
};

const styles = StyleSheet.create({
  bubbleWrapper: {
    marginVertical: 4,
    paddingHorizontal: spacing.sm,
    maxWidth: SCREEN_WIDTH * 0.84,
  },
  wrapperMe: {
    alignSelf: 'flex-end',
  },
  wrapperPartner: {
    alignSelf: 'flex-start',
  },
  bubbleContainer: {
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.15)',
  },
  bubbleMe: {
    borderBottomRightRadius: 4,
  },
  bubblePartner: {
    borderBottomLeftRadius: 4,
  },
  bubbleText: {
    color: '#FFF',
    fontSize: 14,
    lineHeight: 20,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: 4,
    marginTop: 3,
  },
  timestamp: {
    fontSize: 10,
    color: 'rgba(255, 255, 255, 0.65)',
  },
  statusTick: {
    fontSize: 10,
    color: 'rgba(255, 255, 255, 0.75)',
  },
  statusRead: {
    fontSize: 10,
  },
  statusPending: {
    fontSize: 10,
    color: 'rgba(255, 255, 255, 0.5)',
  },
  lovePopBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingVertical: 4,
  },
  lovePopIconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  lovePopIcon: {
    fontSize: 22,
  },
  lovePopInfo: {
    flex: 1,
  },
  lovePopTitle: {
    fontSize: 10,
    fontWeight: '800',
    color: '#FFD5E5',
    letterSpacing: 0.8,
  },
  lovePopMessage: {
    fontSize: 13,
    fontWeight: '700',
    color: '#FFF',
    marginVertical: 2,
  },
  lovePopHint: {
    fontSize: 10,
    fontStyle: 'italic',
    color: 'rgba(255, 255, 255, 0.75)',
  },
  gameInviteCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
    borderRadius: borderRadius.md,
    padding: spacing.xs,
    width: SCREEN_WIDTH * 0.72,
  },
  gameInviteHeader: {
    marginBottom: 4,
  },
  gameInviteTag: {
    fontSize: 9,
    fontWeight: '800',
    color: '#FF75A9',
    letterSpacing: 0.8,
  },
  gameInviteBody: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    marginVertical: 4,
  },
  gameIconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  gameInviteIcon: {
    fontSize: 20,
  },
  gameInviteTextCol: {
    flex: 1,
  },
  gameInviteTitle: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: '800',
  },
  gameInviteSub: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 11,
  },
  gamePlayButton: {
    backgroundColor: colors.light.primary,
    borderRadius: borderRadius.sm,
    paddingVertical: 6,
    alignItems: 'center',
    marginTop: 6,
  },
  gamePlayButtonText: {
    color: '#FFF',
    fontWeight: '800',
    fontSize: 12,
  },
  reactionPillsRow: {
    flexDirection: 'row',
    gap: 4,
    marginTop: -6,
    zIndex: 10,
  },
  reactionsRight: {
    justifyContent: 'flex-end',
    marginRight: 6,
  },
  reactionsLeft: {
    justifyContent: 'flex-start',
    marginLeft: 6,
  },
  reactionPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(30, 20, 45, 0.88)',
    borderWidth: 1,
    borderColor: 'rgba(255, 117, 169, 0.4)',
    borderRadius: borderRadius.round,
    paddingHorizontal: 6,
    paddingVertical: 2,
    gap: 2,
  },
  reactionEmoji: {
    fontSize: 12,
  },
  reactionCount: {
    fontSize: 10,
    color: '#FFF',
    fontWeight: '700',
  },
});
