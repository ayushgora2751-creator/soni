import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  View,
  Dimensions,
  Platform,
  Text,
  TouchableOpacity,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Romantic3DScene } from '../3d/Romantic3DScene';
import { colors } from '../../theme/colors';

const MAX_PHONE_WIDTH = 460;
const MAX_PHONE_HEIGHT = 920;

export const PhoneContainer: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [dimensions, setDimensions] = useState(Dimensions.get('window'));
  const [fullscreenMode, setFullscreenMode] = useState(false);

  useEffect(() => {
    const handler = ({ window }: { window: any }) => {
      setDimensions(window);
    };
    const sub = Dimensions.addEventListener('change', handler);
    return () => sub?.remove();
  }, []);

  const isWideScreen = Platform.OS === 'web' && dimensions.width > 540 && !fullscreenMode;

  if (!isWideScreen) {
    // Pure mobile native full-bleed layout for phones
    return (
      <View style={styles.mobileFullBleed}>
        {children}
      </View>
    );
  }

  // Desktop / Tablet 3D Luxury Flagship Phone Chassis
  return (
    <LinearGradient
      colors={['#100B18', '#20112F', '#39143C', '#100B18']}
      style={styles.desktopOuter}
    >
      {/* 3D Stardust & Floating Hearts Universe in background */}
      <Romantic3DScene interactive={true} />

      {/* Viewport Mode Switcher Pill */}
      <View style={styles.topControlBar}>
        <View style={styles.brandingPill}>
          <Text style={styles.brandingEmoji}>💖</Text>
          <Text style={styles.brandingText}>TWO HEARTS · PHONE EXPERIENCE</Text>
        </View>

        <TouchableOpacity
          style={styles.togglePill}
          onPress={() => setFullscreenMode(!fullscreenMode)}
          activeOpacity={0.8}
        >
          <Text style={styles.toggleText}>
            {fullscreenMode ? '📱 Switch to Phone Frame' : '🖥️ Maximize Fullscreen'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* 3D Smartphone Device Mockup Frame */}
      <View style={styles.phoneFrameWrapper}>
        <View style={styles.phoneBezel}>
          {/* Dynamic Island / Speaker Notch */}
          <View style={styles.dynamicIslandContainer}>
            <View style={styles.dynamicIsland}>
              <View style={styles.cameraLens} />
              <View style={styles.speakerPill} />
            </View>
          </View>

          {/* Screen Display Glass */}
          <View style={styles.phoneScreen}>
            {children}
          </View>

          {/* Bottom Home Indicator Bar */}
          <View style={styles.homeBarContainer}>
            <View style={styles.homeBar} />
          </View>
        </View>
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  mobileFullBleed: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  desktopOuter: {
    flex: 1,
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    overflow: 'hidden',
  },
  topControlBar: {
    position: 'absolute',
    top: 14,
    left: 20,
    right: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    zIndex: 100,
  },
  brandingPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
    gap: 6,
    borderWidth: 1,
    borderColor: 'rgba(255, 117, 169, 0.3)',
  },
  brandingEmoji: {
    fontSize: 14,
  },
  brandingText: {
    color: '#FFF',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.8,
  },
  togglePill: {
    backgroundColor: 'rgba(255, 117, 169, 0.25)',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: colors.light.primary,
  },
  toggleText: {
    color: '#FFF',
    fontSize: 11,
    fontWeight: '700',
  },
  phoneFrameWrapper: {
    width: '100%',
    maxWidth: MAX_PHONE_WIDTH,
    height: '92%',
    maxHeight: MAX_PHONE_HEIGHT,
    padding: 6,
    zIndex: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  phoneBezel: {
    width: '100%',
    height: '100%',
    backgroundColor: '#1E1428',
    borderRadius: 48,
    borderWidth: 5,
    borderColor: 'rgba(255, 117, 169, 0.45)',
    shadowColor: '#FF75A9',
    shadowOffset: { width: 0, height: 18 },
    shadowOpacity: 0.45,
    shadowRadius: 32,
    elevation: 20,
    position: 'relative',
    overflow: 'hidden',
  },
  dynamicIslandContainer: {
    position: 'absolute',
    top: 8,
    left: 0,
    right: 0,
    alignItems: 'center',
    zIndex: 9999,
    pointerEvents: 'none',
  },
  dynamicIsland: {
    width: 108,
    height: 24,
    backgroundColor: '#000000',
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
  },
  cameraLens: {
    width: 9,
    height: 9,
    borderRadius: 4.5,
    backgroundColor: '#1B243B',
    borderWidth: 1,
    borderColor: '#384666',
  },
  speakerPill: {
    width: 44,
    height: 3,
    borderRadius: 1.5,
    backgroundColor: '#232029',
  },
  phoneScreen: {
    flex: 1,
    width: '100%',
    height: '100%',
    position: 'relative',
  },
  homeBarContainer: {
    position: 'absolute',
    bottom: 4,
    left: 0,
    right: 0,
    alignItems: 'center',
    zIndex: 9999,
    pointerEvents: 'none',
  },
  homeBar: {
    width: 110,
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
  },
});
