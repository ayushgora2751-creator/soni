import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Dimensions,
  Modal,
} from 'react-native';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { GradientContainer } from '../../components/common/GradientContainer';
import { GlassCard } from '../../components/common/GlassCard';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing, borderRadius } from '../../theme/spacing';

const GRID_SIZE = 7;
const CENTER_R = 3;
const CENTER_C = 3;

// 0: path, 1: wall, 2: switchA (opens GateA), 3: switchB (opens GateB), 4: gateA, 5: gateB, 9: sanctuary
const INITIAL_MAP = [
  [0, 0, 1, 0, 0, 0, 1],
  [1, 0, 1, 0, 1, 0, 0],
  [0, 2, 0, 0, 5, 1, 0], // switch A at (2,1), Gate B at (2,4)
  [0, 1, 1, 9, 1, 1, 0], // Center Sanctuary at (3,3)
  [0, 1, 4, 0, 0, 3, 0], // Gate A at (4,2), switch B at (4,5)
  [0, 0, 1, 0, 1, 0, 1],
  [1, 0, 0, 0, 1, 0, 0],
];

export default function TwoSidedMazeScreen() {
  const router = useRouter();

  const [p1Pos, setP1Pos] = useState({ r: 0, c: 0 });
  const [p2Pos, setP2Pos] = useState({ r: 6, c: 6 });
  const [gateAOpen, setGateAOpen] = useState(false);
  const [gateBOpen, setGateBOpen] = useState(false);
  const [p1Reached, setP1Reached] = useState(false);
  const [p2Reached, setP2Reached] = useState(false);
  const [victory, setVictory] = useState(false);
  const [movesCount, setMovesCount] = useState(0);

  const resetMaze = () => {
    try { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium); } catch {}
    setP1Pos({ r: 0, c: 0 });
    setP2Pos({ r: 6, c: 6 });
    setGateAOpen(false);
    setGateBOpen(false);
    setP1Reached(false);
    setP2Reached(false);
    setVictory(false);
    setMovesCount(0);
  };

  const tryMoveP1 = (dr: number, dc: number) => {
    if (victory) return;
    const nr = p1Pos.r + dr;
    const nc = p1Pos.c + dc;
    if (nr < 0 || nr >= GRID_SIZE || nc < 0 || nc >= GRID_SIZE) return;

    const cell = INITIAL_MAP[nr][nc];
    if (cell === 1) return; // Wall
    if (cell === 4 && !gateAOpen) return; // Closed Gate A
    if (cell === 5 && !gateBOpen) return; // Closed Gate B

    try { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); } catch {}
    setP1Pos({ r: nr, c: nc });
    setMovesCount(m => m + 1);

    // If P1 steps on switch A (2, 1) -> unlocks Gate A for partner!
    if (nr === 2 && nc === 1) {
      if (!gateAOpen) {
        try { Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success); } catch {}
        setGateAOpen(true);
      }
    }

    if (nr === CENTER_R && nc === CENTER_C) {
      setP1Reached(true);
      if (p2Reached || (p2Pos.r === CENTER_R && p2Pos.c === CENTER_C)) {
        setVictory(true);
      }
    }
  };

  const tryMoveP2 = (dr: number, dc: number) => {
    if (victory) return;
    const nr = p2Pos.r + dr;
    const nc = p2Pos.c + dc;
    if (nr < 0 || nr >= GRID_SIZE || nc < 0 || nc >= GRID_SIZE) return;

    const cell = INITIAL_MAP[nr][nc];
    if (cell === 1) return; // Wall
    if (cell === 4 && !gateAOpen) return; // Closed Gate A
    if (cell === 5 && !gateBOpen) return; // Closed Gate B

    try { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); } catch {}
    setP2Pos({ r: nr, c: nc });
    setMovesCount(m => m + 1);

    // If P2 steps on switch B (4, 5) -> unlocks Gate B for partner!
    if (nr === 4 && nc === 5) {
      if (!gateBOpen) {
        try { Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success); } catch {}
        setGateBOpen(true);
      }
    }

    if (nr === CENTER_R && nc === CENTER_C) {
      setP2Reached(true);
      if (p1Reached || (p1Pos.r === CENTER_R && p1Pos.c === CENTER_C)) {
        setVictory(true);
      }
    }
  };

  return (
    <GradientContainer variant="dark">
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <Text style={styles.backText}>← Back</Text>
          </TouchableOpacity>
          <View style={styles.titleContainer}>
            <Text style={[typography.h3, styles.title]}>Two-Sided Maze</Text>
            <Badge label="COOPERATIVE LABYRINTH" variant="primary" />
          </View>
        </View>

        {/* Status Indicators */}
        <GlassCard style={styles.statusBar}>
          <View style={styles.statusItem}>
            <Text style={styles.statusLabel}>GATE A (Unlocked by P1):</Text>
            <Text style={[styles.statusVal, { color: gateAOpen ? '#4ADE80' : '#FF4D6D' }]}>
              {gateAOpen ? 'UNLOCKED 🔓' : 'LOCKED 🔒'}
            </Text>
          </View>
          <View style={styles.statusItem}>
            <Text style={styles.statusLabel}>GATE B (Unlocked by P2):</Text>
            <Text style={[styles.statusVal, { color: gateBOpen ? '#4ADE80' : '#FF4D6D' }]}>
              {gateBOpen ? 'UNLOCKED 🔓' : 'LOCKED 🔒'}
            </Text>
          </View>
        </GlassCard>

        {/* Maze Grid */}
        <View style={styles.mazeWrapper}>
          <View style={styles.grid}>
            {INITIAL_MAP.map((row, rIdx) => (
              <View key={rIdx} style={styles.gridRow}>
                {row.map((val, cIdx) => {
                  const isP1 = p1Pos.r === rIdx && p1Pos.c === cIdx;
                  const isP2 = p2Pos.r === rIdx && p2Pos.c === cIdx;
                  const isCenter = rIdx === CENTER_R && cIdx === CENTER_C;
                  const isGateA = val === 4;
                  const isGateB = val === 5;
                  const isSwitchA = val === 2;
                  const isSwitchB = val === 3;
                  const isWall = val === 1;

                  return (
                    <View
                      key={cIdx}
                      style={[
                        styles.cell,
                        isWall && styles.wallCell,
                        isCenter && styles.centerCell,
                        isGateA && (gateAOpen ? styles.gateOpen : styles.gateClosed),
                        isGateB && (gateBOpen ? styles.gateOpen : styles.gateClosed),
                        (isSwitchA || isSwitchB) && styles.switchCell,
                      ]}
                    >
                      {isP1 && isP2 ? (
                        <Text style={styles.avatarEmoji}>💑</Text>
                      ) : isP1 ? (
                        <Text style={styles.avatarEmoji}>💖</Text>
                      ) : isP2 ? (
                        <Text style={styles.avatarEmoji}>💜</Text>
                      ) : isCenter ? (
                        <Text style={styles.cellEmoji}>✨</Text>
                      ) : isSwitchA ? (
                        <Text style={styles.cellEmoji}>🔘A</Text>
                      ) : isSwitchB ? (
                        <Text style={styles.cellEmoji}>🔘B</Text>
                      ) : isGateA ? (
                        <Text style={styles.gateEmoji}>{gateAOpen ? '░' : '🚪A'}</Text>
                      ) : isGateB ? (
                        <Text style={styles.gateEmoji}>{gateBOpen ? '░' : '🚪B'}</Text>
                      ) : null}
                    </View>
                  );
                })}
              </View>
            ))}
          </View>
        </View>

        {/* D-Pad Controls for Both Players */}
        <View style={styles.dualControls}>
          {/* Partner 1 D-Pad */}
          <View style={styles.dpadBox}>
            <Text style={[styles.dpadTitle, { color: colors.light.primary }]}>Partner 1 (💖)</Text>
            <View style={styles.dpad}>
              <TouchableOpacity onPress={() => tryMoveP1(-1, 0)} style={styles.dBtn}><Text style={styles.dText}>▲</Text></TouchableOpacity>
              <View style={styles.dMiddleRow}>
                <TouchableOpacity onPress={() => tryMoveP1(0, -1)} style={styles.dBtn}><Text style={styles.dText}>◀</Text></TouchableOpacity>
                <View style={styles.dCenterSpace} />
                <TouchableOpacity onPress={() => tryMoveP1(0, 1)} style={styles.dBtn}><Text style={styles.dText}>▶</Text></TouchableOpacity>
              </View>
              <TouchableOpacity onPress={() => tryMoveP1(1, 0)} style={styles.dBtn}><Text style={styles.dText}>▼</Text></TouchableOpacity>
            </View>
          </View>

          {/* Partner 2 D-Pad */}
          <View style={styles.dpadBox}>
            <Text style={[styles.dpadTitle, { color: '#B69CFF' }]}>Partner 2 (💜)</Text>
            <View style={styles.dpad}>
              <TouchableOpacity onPress={() => tryMoveP2(-1, 0)} style={styles.dBtn}><Text style={styles.dText}>▲</Text></TouchableOpacity>
              <View style={styles.dMiddleRow}>
                <TouchableOpacity onPress={() => tryMoveP2(0, -1)} style={styles.dBtn}><Text style={styles.dText}>◀</Text></TouchableOpacity>
                <View style={styles.dCenterSpace} />
                <TouchableOpacity onPress={() => tryMoveP2(0, 1)} style={styles.dBtn}><Text style={styles.dText}>▶</Text></TouchableOpacity>
              </View>
              <TouchableOpacity onPress={() => tryMoveP2(1, 0)} style={styles.dBtn}><Text style={styles.dText}>▼</Text></TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Victory Celebration Modal */}
        <Modal visible={victory} transparent animationType="fade">
          <View style={styles.modalBg}>
            <GlassCard variant="glow" style={styles.modalCard}>
              <Text style={styles.modalEmoji}>💍</Text>
              <Text style={[typography.h2, styles.modalTitle]}>Two Hearts Reunited!</Text>
              <Text style={styles.modalDesc}>
                You unlocked each other’s gates, conquered the labyrinth, and met at the sanctuary in {movesCount} cooperative steps!
              </Text>
              <View style={styles.whisperBox}>
                <Text style={styles.whisperTitle}>✨ Secret Couple Whisper</Text>
                <Text style={styles.whisperText}>
                  "No matter how complicated life’s maze becomes, we will always find our way back to each other."
                </Text>
              </View>
              <View style={styles.modalBtnRow}>
                <Button title="Play Again" onPress={resetMaze} style={{ flex: 1 }} />
                <Button title="Exit" variant="secondary" onPress={() => router.back()} style={{ flex: 1 }} />
              </View>
            </GlassCard>
          </View>
        </Modal>
      </View>
    </GradientContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50,
    paddingHorizontal: spacing.md,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  backButton: {
    padding: spacing.xs,
  },
  backText: {
    color: '#FFF',
    fontSize: 15,
  },
  titleContainer: {
    flex: 1,
    alignItems: 'center',
    marginRight: 40,
  },
  title: {
    color: '#FFF',
    marginBottom: 2,
  },
  statusBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
    marginBottom: spacing.xs,
  },
  statusItem: {
    alignItems: 'center',
  },
  statusLabel: {
    fontSize: 9,
    color: 'rgba(255,255,255,0.6)',
    fontWeight: '700',
  },
  statusVal: {
    fontSize: 11,
    fontWeight: '800',
    marginTop: 2,
  },
  mazeWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: spacing.xs,
  },
  grid: {
    width: 320,
    height: 320,
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: borderRadius.lg,
    borderWidth: 2,
    borderColor: 'rgba(255, 117, 169, 0.4)',
    overflow: 'hidden',
  },
  gridRow: {
    flex: 1,
    flexDirection: 'row',
  },
  cell: {
    flex: 1,
    borderWidth: 0.5,
    borderColor: 'rgba(255,255,255,0.08)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  wallCell: {
    backgroundColor: 'rgba(255,255,255,0.25)',
  },
  centerCell: {
    backgroundColor: 'rgba(255, 117, 169, 0.35)',
  },
  switchCell: {
    backgroundColor: 'rgba(255, 215, 0, 0.15)',
  },
  gateClosed: {
    backgroundColor: 'rgba(255, 77, 109, 0.4)',
  },
  gateOpen: {
    backgroundColor: 'rgba(74, 222, 128, 0.15)',
  },
  avatarEmoji: {
    fontSize: 22,
  },
  cellEmoji: {
    fontSize: 14,
  },
  gateEmoji: {
    fontSize: 11,
    fontWeight: '700',
    color: '#FFF',
  },
  dualControls: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: spacing.xs,
  },
  dpadBox: {
    alignItems: 'center',
  },
  dpadTitle: {
    fontSize: 11,
    fontWeight: '700',
    marginBottom: 4,
  },
  dpad: {
    alignItems: 'center',
  },
  dMiddleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 2,
  },
  dCenterSpace: {
    width: 36,
    height: 36,
  },
  dBtn: {
    width: 42,
    height: 40,
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '700',
  },
  modalBg: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.8)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.lg,
  },
  modalCard: {
    width: '100%',
    padding: spacing.xl,
    alignItems: 'center',
  },
  modalEmoji: {
    fontSize: 50,
  },
  modalTitle: {
    color: '#FFF',
    marginVertical: spacing.xs,
    textAlign: 'center',
  },
  modalDesc: {
    color: 'rgba(255,255,255,0.8)',
    textAlign: 'center',
    fontSize: 13,
    lineHeight: 18,
  },
  whisperBox: {
    backgroundColor: 'rgba(255, 117, 169, 0.15)',
    borderRadius: borderRadius.md,
    padding: spacing.sm,
    marginVertical: spacing.md,
    borderWidth: 1,
    borderColor: 'rgba(255, 117, 169, 0.4)',
  },
  whisperTitle: {
    color: colors.light.primary,
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 2,
  },
  whisperText: {
    color: '#FFF',
    fontStyle: 'italic',
    fontSize: 13,
    textAlign: 'center',
  },
  modalBtnRow: {
    flexDirection: 'row',
    gap: spacing.md,
    width: '100%',
    marginTop: spacing.sm,
  },
});
