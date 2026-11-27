import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  TextInput,
  TouchableOpacity,
  Text,
} from 'react-native';
import * as Haptics from 'expo-haptics';
import { colors } from '../../theme/colors';
import { spacing, borderRadius } from '../../theme/spacing';

interface ChatInputProps {
  onSendMessage: (text: string) => void;
  onOpenLovePops: () => void;
  onOpenGameInvites: () => void;
  onOpenWallpapers: () => void;
  onTyping: (isTyping: boolean) => void;
  partnerName?: string;
}

export const ChatInput: React.FC<ChatInputProps> = ({
  onSendMessage,
  onOpenLovePops,
  onOpenGameInvites,
  onOpenWallpapers,
  onTyping,
  partnerName = 'Sweetheart',
}) => {
  const [text, setText] = useState('');
  const [showAttachMenu, setShowAttachMenu] = useState(false);

  const handleTextChange = (val: string) => {
    setText(val);
    onTyping(val.trim().length > 0);
  };

  const handleSend = () => {
    if (!text.trim()) return;
    try { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium); } catch {}
    onSendMessage(text.trim());
    setText('');
    onTyping(false);
  };

  const toggleAttachMenu = () => {
    try { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); } catch {}
    setShowAttachMenu((prev) => !prev);
  };

  return (
    <View style={styles.container}>
      {/* Attachment Quick Actions Bar */}
      {showAttachMenu && (
        <View style={styles.attachRow}>
          <TouchableOpacity
            style={styles.attachBtn}
            onPress={() => {
              setShowAttachMenu(false);
              onOpenLovePops();
            }}
          >
            <View style={[styles.attachIconCircle, { backgroundColor: '#FF75A9' }]}>
              <Text style={styles.attachEmoji}>💋</Text>
            </View>
            <Text style={styles.attachLabel}>Love Pop</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.attachBtn}
            onPress={() => {
              setShowAttachMenu(false);
              onOpenGameInvites();
            }}
          >
            <View style={[styles.attachIconCircle, { backgroundColor: '#7956C8' }]}>
              <Text style={styles.attachEmoji}>🎮</Text>
            </View>
            <Text style={styles.attachLabel}>Game Invite</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.attachBtn}
            onPress={() => {
              setShowAttachMenu(false);
              onOpenWallpapers();
            }}
          >
            <View style={[styles.attachIconCircle, { backgroundColor: '#B69CFF' }]}>
              <Text style={styles.attachEmoji}>🎨</Text>
            </View>
            <Text style={styles.attachLabel}>Anime Sky</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Main Input Row */}
      <View style={styles.inputRow}>
        <TouchableOpacity
          activeOpacity={0.7}
          style={[styles.plusButton, showAttachMenu && styles.plusActive]}
          onPress={toggleAttachMenu}
        >
          <Text style={styles.plusIcon}>{showAttachMenu ? '✕' : '✨'}</Text>
        </TouchableOpacity>

        <TextInput
          style={styles.input}
          placeholder={`Message ${partnerName}... ♡`}
          placeholderTextColor="rgba(255, 255, 255, 0.45)"
          value={text}
          onChangeText={handleTextChange}
          multiline
          maxLength={1000}
        />

        <TouchableOpacity
          activeOpacity={0.8}
          disabled={!text.trim()}
          style={[styles.sendButton, !text.trim() && styles.sendDisabled]}
          onPress={handleSend}
        >
          <Text style={styles.sendIcon}>💖</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'rgba(23, 16, 32, 0.88)',
    borderTopWidth: 1,
    borderColor: 'rgba(255, 117, 169, 0.25)',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
  },
  attachRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: spacing.xs,
    borderBottomWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    marginBottom: spacing.xs,
  },
  attachBtn: {
    alignItems: 'center',
  },
  attachIconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  attachEmoji: {
    fontSize: 20,
  },
  attachLabel: {
    color: '#FFF',
    fontSize: 10,
    fontWeight: '700',
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  plusButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  plusActive: {
    backgroundColor: colors.light.primary,
  },
  plusIcon: {
    fontSize: 18,
    color: '#FFF',
  },
  input: {
    flex: 1,
    minHeight: 40,
    maxHeight: 100,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: borderRadius.lg,
    paddingHorizontal: spacing.sm,
    paddingVertical: 8,
    color: '#FFF',
    fontSize: 14,
    borderWidth: 1,
    borderColor: 'rgba(255, 117, 169, 0.2)',
  },
  sendButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.light.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendDisabled: {
    opacity: 0.4,
  },
  sendIcon: {
    fontSize: 18,
  },
});
