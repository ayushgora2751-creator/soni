import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Modal,
  ScrollView,
  TextInput,
} from 'react-native';
import * as Haptics from 'expo-haptics';
import { GlassCard } from '../common/GlassCard';
import { Button } from '../common/Button';
import { Badge } from '../common/Badge';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing, borderRadius } from '../../theme/spacing';

export interface GameOption {
  id: string;
  title: string;
  route: string;
  icon: string;
  badge: string;
}

const POPULAR_GAMES: GameOption[] = [
  { id: 'together-we-win', title: 'Together We Win', route: '/games/together-we-win', icon: '✨', badge: 'CO-OP' },
  { id: 'heart-catcher', title: 'Heart Catcher', route: '/games/heart-catcher', icon: '🧺', badge: 'CO-OP' },
  { id: 'two-sided-maze', title: 'Two-Sided Maze', route: '/games/two-sided-maze', icon: '🌀', badge: 'CO-OP' },
  { id: 'love-bridge', title: 'Love Bridge', route: '/games/love-bridge', icon: '🌉', badge: 'CO-OP' },
  { id: 'couple-race', title: 'Couple Race', route: '/games/couple-race', icon: '🏎️', badge: 'RACE' },
  { id: 'balloon-pop', title: 'Balloon Pop', route: '/games/balloon-pop', icon: '🎈', badge: 'CO-OP' },
  { id: 'truth-or-dare', title: 'Truth or Dare', route: '/games/truth-or-dare', icon: '🎲', badge: 'INTIMACY' },
  { id: 'would-you-rather', title: 'Would You Rather', route: '/games/would-you-rather', icon: '⚖️', badge: 'CHOICES' },
  { id: 'compatibility-quiz', title: 'Compatibility Quiz', route: '/games/compatibility-quiz', icon: '🎯', badge: 'QUIZ' },
  { id: 'tic-tac-toe', title: 'Hearts & Kisses (3x3)', route: '/games/tic-tac-toe', icon: '⭕', badge: 'CLASSIC' },
  { id: 'connect-four', title: 'Connect 4', route: '/games/connect-four', icon: '🔴', badge: 'CLASSIC' },
  { id: 'rock-paper-scissors', title: 'Rock Paper Scissors', route: '/games/rock-paper-scissors', icon: '✌️', badge: 'QUICK' },
  { id: 'snakes-and-ladders', title: 'Snakes & Ladders', route: '/games/snakes-and-ladders', icon: '🪜', badge: 'BOARD' },
  { id: 'chess', title: 'Romantic Chess', route: '/games/chess', icon: '♟️', badge: 'STRATEGY' },
  { id: 'memory-match', title: 'Memory Match', route: '/games/memory-match', icon: '🃏', badge: 'CARDS' },
  { id: 'whack-a-mole', title: 'Whack-a-Heart', route: '/games/whack-a-mole', icon: '🔨', badge: 'REFLEX' },
  { id: 'reaction-challenge', title: 'Reaction Challenge', route: '/games/reaction-challenge', icon: '⚡', badge: 'REFLEX' },
];

interface GameInviteModalProps {
  visible: boolean;
  onClose: () => void;
  onSendGameInvite: (game: GameOption) => void;
}

export const GameInviteModal: React.FC<GameInviteModalProps> = ({
  visible,
  onClose,
  onSendGameInvite,
}) => {
  const [query, setQuery] = useState('');

  const filtered = POPULAR_GAMES.filter((g) =>
    g.title.toLowerCase().includes(query.toLowerCase())
  );

  const handleSelect = (game: GameOption) => {
    try { Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success); } catch {}
    onSendGameInvite(game);
    onClose();
  };

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.modalBg}>
        <GlassCard variant="glow" style={styles.card}>
          <View style={styles.header}>
            <Text style={styles.headerEmoji}>🎮✨</Text>
            <Text style={[typography.h3, styles.title]}>Challenge Partner to a Game</Text>
            <Text style={styles.subtitle}>
              Send an interactive game invitation card straight to your chat!
            </Text>
          </View>

          <View style={styles.searchBox}>
            <Text style={styles.searchIcon}>🔍</Text>
            <TextInput
              style={styles.searchInput}
              placeholder="Search games..."
              placeholderTextColor="rgba(255,255,255,0.4)"
              value={query}
              onChangeText={setQuery}
            />
          </View>

          <ScrollView style={styles.list} showsVerticalScrollIndicator={false}>
            {filtered.map((game) => (
              <TouchableOpacity
                key={game.id}
                activeOpacity={0.8}
                style={styles.item}
                onPress={() => handleSelect(game)}
              >
                <View style={styles.iconCircle}>
                  <Text style={styles.gameIcon}>{game.icon}</Text>
                </View>
                <View style={styles.info}>
                  <Text style={styles.gameTitle}>{game.title}</Text>
                  <Badge label={game.badge} variant="lavender" />
                </View>
                <Text style={styles.inviteText}>Invite ➔</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          <Button
            title="Cancel"
            variant="secondary"
            onPress={onClose}
            style={{ marginTop: spacing.md, width: '100%' }}
          />
        </GlassCard>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalBg: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.8)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.md,
  },
  card: {
    width: '100%',
    maxHeight: '85%',
    padding: spacing.md,
  },
  header: {
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  headerEmoji: {
    fontSize: 32,
  },
  title: {
    color: '#FFF',
    marginTop: 4,
  },
  subtitle: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 12,
    textAlign: 'center',
    marginTop: 2,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: borderRadius.md,
    paddingHorizontal: spacing.sm,
    height: 40,
    marginVertical: spacing.sm,
    borderWidth: 1,
    borderColor: 'rgba(255, 117, 169, 0.3)',
  },
  searchIcon: {
    fontSize: 14,
    marginRight: 6,
  },
  searchInput: {
    flex: 1,
    color: '#FFF',
    fontSize: 13,
  },
  list: {
    maxHeight: 280,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
    borderRadius: borderRadius.lg,
    padding: spacing.xs,
    marginBottom: 6,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.xs,
  },
  gameIcon: {
    fontSize: 20,
  },
  info: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingRight: spacing.sm,
  },
  gameTitle: {
    color: '#FFF',
    fontSize: 13,
    fontWeight: '700',
  },
  inviteText: {
    color: colors.light.primary,
    fontSize: 12,
    fontWeight: '800',
  },
});
