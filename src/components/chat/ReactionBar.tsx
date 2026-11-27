import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import * as Haptics from 'expo-haptics';
import { borderRadius } from '../../theme/spacing';

const REACTIONS = ['💖', '😘', '😍', '🔥', '✨', '🥺'];

interface ReactionBarProps {
  onSelectReaction: (reaction: string) => void;
  onDismiss: () => void;
}

export const ReactionBar: React.FC<ReactionBarProps> = ({
  onSelectReaction,
  onDismiss,
}) => {
  const handleSelect = (emoji: string) => {
    try { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); } catch {}
    onSelectReaction(emoji);
    onDismiss();
  };

  return (
    <View style={styles.overlay}>
      <TouchableOpacity activeOpacity={1} style={styles.backdrop} onPress={onDismiss} />
      <View style={styles.bar}>
        {REACTIONS.map((emoji) => (
          <TouchableOpacity
            key={emoji}
            activeOpacity={0.7}
            style={styles.emojiBtn}
            onPress={() => handleSelect(emoji)}
          >
            <Text style={styles.emoji}>{emoji}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 999,
  },
  backdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  bar: {
    flexDirection: 'row',
    backgroundColor: 'rgba(28, 18, 42, 0.95)',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: borderRadius.round,
    borderWidth: 1.5,
    borderColor: 'rgba(255, 117, 169, 0.5)',
    gap: 8,
    shadowColor: '#FF75A9',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 10,
    elevation: 8,
  },
  emojiBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  emoji: {
    fontSize: 22,
  },
});
