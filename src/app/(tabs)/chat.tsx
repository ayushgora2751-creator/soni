import React, { useState, useEffect, useRef } from 'react';
import {
  StyleSheet,
  View,
  Text,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
  Dimensions,
  SafeAreaView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import { MessageBubble } from '../../components/chat/MessageBubble';
import { ChatInput } from '../../components/chat/ChatInput';
import { TypingIndicator } from '../../components/chat/TypingIndicator';
import { ReactionBar } from '../../components/chat/ReactionBar';
import { LovePopModal, LovePopType } from '../../components/chat/LovePopModal';
import { GameInviteModal, GameOption } from '../../components/chat/GameInviteModal';
import { AnimeWallpaperModal } from '../../components/chat/AnimeWallpaperModal';
import { ANIME_WALLPAPERS, AnimeWallpaper } from '../../theme/animeThemes';
import { ChatMessage, MessageReaction } from '../../services/chat/types';
import { chatService } from '../../services/chat/chatService';
import { useAuth } from '../../features/auth/providers/AuthProvider';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing, borderRadius } from '../../theme/spacing';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

// Seed messages for romantic first impression
const INITIAL_DEMO_MESSAGES: ChatMessage[] = [
  {
    id: 'demo-1',
    coupleId: 'demo-couple',
    senderId: 'partner-id',
    messageType: 'text',
    content: 'Good morning my love! 🌸 Did you sleep well?',
    status: 'read',
    createdAt: new Date(Date.now() - 3600000 * 2).toISOString(),
    updatedAt: new Date().toISOString(),
    reactions: [{ id: 'r1', messageId: 'demo-1', userId: 'user-id', reaction: '💖', createdAt: new Date().toISOString() }],
  },
  {
    id: 'demo-2',
    coupleId: 'demo-couple',
    senderId: 'user-id',
    messageType: 'text',
    content: 'Yes! Dreamt of our next roadtrip under the starlit sky ✨',
    status: 'read',
    createdAt: new Date(Date.now() - 3600000 * 1.8).toISOString(),
    updatedAt: new Date().toISOString(),
    reactions: [{ id: 'r2', messageId: 'demo-2', userId: 'partner-id', reaction: '😍', createdAt: new Date().toISOString() }],
  },
  {
    id: 'demo-3',
    coupleId: 'demo-couple',
    senderId: 'partner-id',
    messageType: 'love_pop',
    content: 'Sent you a Sweet Kiss Burst! 💋',
    metadata: { popType: 'kiss_burst' },
    status: 'read',
    createdAt: new Date(Date.now() - 3600000 * 1.5).toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'demo-4',
    coupleId: 'demo-couple',
    senderId: 'partner-id',
    messageType: 'game_invite',
    content: 'Challenged you to Together We Win! 🎮',
    metadata: {
      gameId: 'together-we-win',
      gameTitle: 'Together We Win',
      gameRoute: '/games/together-we-win',
      gameIcon: '✨',
    },
    status: 'read',
    createdAt: new Date(Date.now() - 3600000 * 0.5).toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

export default function ChatScreen() {
  const { user } = useAuth();
  const currentUserId = user?.id || 'user-id';
  const coupleId = 'active-couple-id';

  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_DEMO_MESSAGES);
  const [partnerTyping, setPartnerTyping] = useState(false);
  const [partnerOnline, setPartnerOnline] = useState(true);
  const [selectedWallpaper, setSelectedWallpaper] = useState<AnimeWallpaper>(ANIME_WALLPAPERS[0]);

  // Modals state
  const [showLovePopModal, setShowLovePopModal] = useState(false);
  const [showGameModal, setShowGameModal] = useState(false);
  const [showWallpaperModal, setShowWallpaperModal] = useState(false);
  const [activeReactionTarget, setActiveReactionTarget] = useState<ChatMessage | null>(null);

  // Love Pop full-screen burst animation state
  const [activeLovePopBurst, setActiveLovePopBurst] = useState<string | null>(null);

  const flatListRef = useRef<FlatList>(null);

  // Subscribe to real-time events
  useEffect(() => {
    const unsubscribe = chatService.subscribeToCoupleChat(
      coupleId,
      currentUserId,
      (newMsg) => {
        try { Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success); } catch {}
        setMessages((prev) => [newMsg, ...prev]);
        if (newMsg.messageType === 'love_pop') {
          triggerLovePopBurst(newMsg.metadata?.popType || 'kiss_burst');
        }
      },
      (newReaction) => {
        setMessages((prev) =>
          prev.map((m) =>
            m.id === newReaction.messageId
              ? {
                  ...m,
                  reactions: [...(m.reactions || []).filter((r) => r.userId !== newReaction.userId), newReaction],
                }
              : m
          )
        );
      },
      (isTyping) => setPartnerTyping(isTyping),
      (presence) => setPartnerOnline(presence.isOnline)
    );

    return () => {
      unsubscribe();
    };
  }, [coupleId, currentUserId]);

  const triggerLovePopBurst = (popType: string) => {
    try { Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning); } catch {}
    setActiveLovePopBurst(popType);
    setTimeout(() => {
      setActiveLovePopBurst(null);
    }, 2800);
  };

  const handleSendMessage = async (text: string) => {
    const newMsg: ChatMessage = {
      id: `local-${Date.now()}`,
      coupleId,
      senderId: currentUserId,
      messageType: 'text',
      content: text,
      status: 'sent',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      reactions: [],
    };
    setMessages((prev) => [newMsg, ...prev]);

    // Send to Supabase
    await chatService.sendTextMessage({
      coupleId,
      senderId: currentUserId,
      content: text,
    });
  };

  const handleSendLovePop = async (pop: LovePopType) => {
    triggerLovePopBurst(pop.id);
    const newMsg: ChatMessage = {
      id: `local-${Date.now()}`,
      coupleId,
      senderId: currentUserId,
      messageType: 'love_pop',
      content: `Sent you a ${pop.title}! ${pop.emoji}`,
      metadata: { popType: pop.id },
      status: 'sent',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      reactions: [],
    };
    setMessages((prev) => [newMsg, ...prev]);

    await chatService.sendLovePop({
      coupleId,
      senderId: currentUserId,
      popType: pop.id,
      message: newMsg.content || undefined,
    });
  };

  const handleSendGameInvite = async (game: GameOption) => {
    const newMsg: ChatMessage = {
      id: `local-${Date.now()}`,
      coupleId,
      senderId: currentUserId,
      messageType: 'game_invite',
      content: `Challenged you to a game of ${game.title}! 🎮`,
      metadata: {
        gameId: game.id,
        gameTitle: game.title,
        gameRoute: game.route,
        gameIcon: game.icon,
      },
      status: 'sent',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      reactions: [],
    };
    setMessages((prev) => [newMsg, ...prev]);

    await chatService.sendGameInvite({
      coupleId,
      senderId: currentUserId,
      gameId: game.id,
      gameTitle: game.title,
      gameRoute: game.route,
      gameIcon: game.icon,
    });
  };

  const handleSelectReaction = async (reaction: string) => {
    if (!activeReactionTarget) return;
    const targetId = activeReactionTarget.id;

    setMessages((prev) =>
      prev.map((m) =>
        m.id === targetId
          ? {
              ...m,
              reactions: [
                ...(m.reactions || []).filter((r) => r.userId !== currentUserId),
                { id: `r-${Date.now()}`, messageId: targetId, userId: currentUserId, reaction, createdAt: new Date().toISOString() },
              ],
            }
          : m
      )
    );

    await chatService.addReaction(targetId, currentUserId, reaction);
  };

  return (
    <LinearGradient
      colors={selectedWallpaper.gradientColors}
      style={styles.container}
    >
      <SafeAreaView style={styles.safeArea}>
        {/* Anime Atmospheric Chat Header */}
        <View style={styles.header}>
          <View style={styles.headerPartnerInfo}>
            <View style={styles.avatarBox}>
              <Text style={styles.avatarEmoji}>🌸</Text>
              <View style={[styles.statusDot, partnerOnline ? styles.onlineDot : styles.awayDot]} />
            </View>
            <View>
              <Text style={styles.partnerName}>Soulmate ♡</Text>
              <Text style={styles.partnerStatus}>
                {partnerOnline ? 'Connected in Private Space' : 'Last seen recently'}
              </Text>
            </View>
          </View>

          {/* Quick Header Action Pills */}
          <View style={styles.headerActions}>
            <TouchableOpacity
              style={styles.pillBtn}
              onPress={() => setShowLovePopModal(true)}
              activeOpacity={0.75}
            >
              <Text style={styles.pillEmoji}>💋</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.pillBtn}
              onPress={() => setShowGameModal(true)}
              activeOpacity={0.75}
            >
              <Text style={styles.pillEmoji}>🎮</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.pillBtn, styles.wallpaperPill]}
              onPress={() => setShowWallpaperModal(true)}
              activeOpacity={0.75}
            >
              <Text style={styles.pillEmoji}>🎨</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Wallpaper Subtitle Banner */}
        <View style={styles.wallpaperBanner}>
          <Text style={styles.wallpaperBannerText}>
            Theme: {selectedWallpaper.name} · {selectedWallpaper.tagline}
          </Text>
        </View>

        {/* Messages Stream */}
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={styles.keyboardContainer}
          keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
        >
          <FlatList
            ref={flatListRef}
            data={messages}
            inverted
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.listContent}
            renderItem={({ item }) => (
              <MessageBubble
                message={item}
                isMe={item.senderId === currentUserId}
                onLongPress={(m) => setActiveReactionTarget(m)}
                onLovePopTap={(popType) => triggerLovePopBurst(popType)}
                wallpaper={selectedWallpaper}
              />
            )}
          />

          {partnerTyping && <TypingIndicator partnerName="Soulmate" />}

          {/* Chat Input Bar */}
          <ChatInput
            onSendMessage={handleSendMessage}
            onOpenLovePops={() => setShowLovePopModal(true)}
            onOpenGameInvites={() => setShowGameModal(true)}
            onOpenWallpapers={() => setShowWallpaperModal(true)}
            onTyping={(isTyping) => chatService.broadcastTyping(coupleId, currentUserId, isTyping)}
            partnerName="Soulmate"
          />
        </KeyboardAvoidingView>

        {/* Reaction Bar */}
        {activeReactionTarget && (
          <ReactionBar
            onSelectReaction={handleSelectReaction}
            onDismiss={() => setActiveReactionTarget(null)}
          />
        )}

        {/* Love Pop Selection Modal */}
        <LovePopModal
          visible={showLovePopModal}
          onClose={() => setShowLovePopModal(false)}
          onSendLovePop={handleSendLovePop}
        />

        {/* Game Invite Selection Modal */}
        <GameInviteModal
          visible={showGameModal}
          onClose={() => setShowGameModal(false)}
          onSendGameInvite={handleSendGameInvite}
        />

        {/* Anime Wallpaper Selector Modal */}
        <AnimeWallpaperModal
          visible={showWallpaperModal}
          onClose={() => setShowWallpaperModal(false)}
          selectedWallpaper={selectedWallpaper}
          onSelectWallpaper={(wp) => setSelectedWallpaper(wp)}
        />

        {/* Full-Screen Love Pop Celebration Burst Animation Overlay */}
        {activeLovePopBurst && (
          <View style={styles.burstOverlay} pointerEvents="none">
            <View style={styles.burstCenter}>
              <Text style={styles.burstBigEmoji}>
                {activeLovePopBurst === 'kiss_burst' ? '💋💋💋' :
                 activeLovePopBurst === 'heart_shower' ? '💖✨💖' :
                 activeLovePopBurst === 'cuddle_hug' ? '🫂💜🫂' :
                 activeLovePopBurst === 'love_bomb' ? '💣💥💖' : '✨🌟✨'}
              </Text>
              <Text style={styles.burstBanner}>
                {activeLovePopBurst.toUpperCase().replace('_', ' ')}!
              </Text>
            </View>
          </View>
        )}
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    backgroundColor: 'rgba(23, 16, 32, 0.65)',
    borderBottomWidth: 1,
    borderColor: 'rgba(255, 117, 169, 0.2)',
  },
  headerPartnerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  avatarBox: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  avatarEmoji: {
    fontSize: 20,
  },
  statusDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    position: 'absolute',
    bottom: 0,
    right: 0,
    borderWidth: 2,
    borderColor: '#171020',
  },
  onlineDot: {
    backgroundColor: '#4ADE80',
  },
  awayDot: {
    backgroundColor: '#FF75A9',
  },
  partnerName: {
    color: '#FFF',
    fontSize: 15,
    fontWeight: '800',
  },
  partnerStatus: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 10,
  },
  headerActions: {
    flexDirection: 'row',
    gap: 6,
  },
  pillBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  wallpaperPill: {
    backgroundColor: 'rgba(255, 117, 169, 0.3)',
    borderWidth: 1,
    borderColor: colors.light.primary,
  },
  pillEmoji: {
    fontSize: 16,
  },
  wallpaperBanner: {
    backgroundColor: 'rgba(0, 0, 0, 0.25)',
    paddingVertical: 3,
    paddingHorizontal: spacing.sm,
    alignItems: 'center',
  },
  wallpaperBannerText: {
    color: 'rgba(255, 255, 255, 0.6)',
    fontSize: 10,
    fontWeight: '600',
  },
  keyboardContainer: {
    flex: 1,
  },
  listContent: {
    paddingVertical: spacing.sm,
  },
  burstOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.45)',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 9999,
  },
  burstCenter: {
    alignItems: 'center',
    backgroundColor: 'rgba(28, 18, 42, 0.92)',
    paddingVertical: spacing.xl,
    paddingHorizontal: spacing.xxl,
    borderRadius: borderRadius.xl,
    borderWidth: 2,
    borderColor: colors.light.primary,
  },
  burstBigEmoji: {
    fontSize: 48,
    marginBottom: spacing.xs,
  },
  burstBanner: {
    color: '#FF75A9',
    fontSize: 16,
    fontWeight: '900',
    letterSpacing: 1.5,
  },
});
