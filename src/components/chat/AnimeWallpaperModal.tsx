import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Modal,
  ScrollView,
} from 'react-native';
import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import { GlassCard } from '../common/GlassCard';
import { Button } from '../common/Button';
import { ANIME_WALLPAPERS, AnimeWallpaper } from '../../theme/animeThemes';
import { typography } from '../../theme/typography';
import { spacing, borderRadius } from '../../theme/spacing';

interface AnimeWallpaperModalProps {
  visible: boolean;
  selectedWallpaper: AnimeWallpaper;
  onSelectWallpaper: (wallpaper: AnimeWallpaper) => void;
  onClose: () => void;
}

export const AnimeWallpaperModal: React.FC<AnimeWallpaperModalProps> = ({
  visible,
  selectedWallpaper,
  onSelectWallpaper,
  onClose,
}) => {
  const handleSelect = (wp: AnimeWallpaper) => {
    try { Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success); } catch {}
    onSelectWallpaper(wp);
    onClose();
  };

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.modalBg}>
        <GlassCard variant="glow" style={styles.card}>
          <View style={styles.header}>
            <Text style={styles.headerEmoji}>🎨✨</Text>
            <Text style={[typography.h3, styles.title]}>Romantic Anime Skies</Text>
            <Text style={styles.subtitle}>
              Customize your private couple chat with breathtaking anime atmospheres!
            </Text>
          </View>

          <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
            <View style={styles.grid}>
              {ANIME_WALLPAPERS.map((wp) => {
                const isCurrent = wp.id === selectedWallpaper.id;
                return (
                  <TouchableOpacity
                    key={wp.id}
                    activeOpacity={0.85}
                    onPress={() => handleSelect(wp)}
                    style={[
                      styles.wallpaperItem,
                      isCurrent && styles.itemSelected,
                    ]}
                  >
                    <LinearGradient
                      colors={wp.gradientColors}
                      style={styles.previewGradient}
                    >
                      <View style={styles.particlePreview}>
                        <Text style={styles.particleEmoji}>{wp.particles.join(' ')}</Text>
                      </View>
                      <View style={styles.nameOverlay}>
                        <Text style={styles.wpName}>{wp.name}</Text>
                        <Text style={styles.wpTagline}>{wp.tagline}</Text>
                      </View>
                      {isCurrent && (
                        <View style={styles.activeCheck}>
                          <Text style={styles.checkText}>✓ ACTIVE</Text>
                        </View>
                      )}
                    </LinearGradient>
                  </TouchableOpacity>
                );
              })}
            </View>
          </ScrollView>

          <Button
            title="Done"
            variant="primary"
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
    color: 'rgba(255, 255, 255, 0.75)',
    fontSize: 12,
    textAlign: 'center',
    marginTop: 2,
  },
  scroll: {
    marginVertical: spacing.sm,
  },
  grid: {
    gap: spacing.sm,
  },
  wallpaperItem: {
    height: 100,
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  itemSelected: {
    borderColor: '#FF75A9',
  },
  previewGradient: {
    flex: 1,
    padding: spacing.sm,
    justifyContent: 'space-between',
  },
  particlePreview: {
    alignItems: 'flex-end',
  },
  particleEmoji: {
    fontSize: 14,
  },
  nameOverlay: {},
  wpName: {
    color: '#FFF',
    fontSize: 15,
    fontWeight: '800',
  },
  wpTagline: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 11,
    marginTop: 2,
  },
  activeCheck: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: 'rgba(255, 117, 169, 0.9)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: borderRadius.sm,
  },
  checkText: {
    color: '#FFF',
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 0.5,
  },
});
