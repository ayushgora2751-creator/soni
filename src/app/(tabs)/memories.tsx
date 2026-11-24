import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { Image } from 'expo-image';
import { GradientContainer } from '../../components/common/GradientContainer';
import { GlassCard } from '../../components/common/GlassCard';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing, borderRadius } from '../../theme/spacing';

const { width } = Dimensions.get('window');
const PHOTO_SIZE = (width - spacing.lg * 2 - spacing.md) / 2;

interface MemoryItem {
  id: string;
  url: string;
  caption: string;
  date: string;
  location?: string;
  isFavorite?: boolean;
}

const SAMPLE_MEMORIES: MemoryItem[] = [
  {
    id: '1',
    url: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=600&q=80',
    caption: 'Watching the sunset on our anniversary trip 🌅',
    date: '2023-10-15',
    location: 'Santorini, Greece',
    isFavorite: true,
  },
  {
    id: '2',
    url: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=600&q=80',
    caption: 'First coffee date in the rain ☕🌧️',
    date: '2022-10-15',
    location: 'Little Tokyo Cafe',
  },
  {
    id: '3',
    url: 'https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?auto=format&fit=crop&w=600&q=80',
    caption: 'Stargazing at the mountain cabin ✨',
    date: '2024-02-14',
    location: 'Aspen Cabin',
    isFavorite: true,
  },
  {
    id: '4',
    url: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=600&q=80',
    caption: 'Cooked homemade pasta together! Messy but delicious 🍝',
    date: '2024-06-20',
  },
];

export default function MemoriesScreen() {
  const [filter, setFilter] = useState<'all' | 'favorites'>('all');

  const displayed = filter === 'favorites'
    ? SAMPLE_MEMORIES.filter(m => m.isFavorite)
    : SAMPLE_MEMORIES;

  return (
    <GradientContainer variant="light">
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.header}>
          <View>
            <Text style={[typography.h2, styles.title]}>Our Little World</Text>
            <Text style={[typography.body, styles.subtitle]}>
              A private vault for our most cherished memories.
            </Text>
          </View>
        </View>

        {/* "On This Day" Special Flashback Banner */}
        <GlassCard style={styles.flashbackCard} variant="glow">
          <View style={styles.flashbackHeader}>
            <Badge label="ON THIS DAY" variant="primary" />
            <Text style={styles.flashbackYear}>1 Year Ago Today</Text>
          </View>
          <Image
            source={{ uri: SAMPLE_MEMORIES[0].url }}
            style={styles.flashbackImage}
            contentFit="cover"
          />
          <Text style={[typography.bodyMedium, styles.flashbackCaption]}>
            {SAMPLE_MEMORIES[0].caption}
          </Text>
        </GlassCard>

        {/* Filter Tabs */}
        <View style={styles.filterRow}>
          <Button
            title="All Memories (24)"
            size="sm"
            variant={filter === 'all' ? 'primary' : 'ghost'}
            onPress={() => setFilter('all')}
          />
          <Button
            title="Favorites ❤️"
            size="sm"
            variant={filter === 'favorites' ? 'primary' : 'ghost'}
            onPress={() => setFilter('favorites')}
          />
        </View>

        {/* Photo Gallery Grid */}
        <View style={styles.grid}>
          {displayed.map((item) => (
            <GlassCard key={item.id} style={styles.gridItem}>
              <Image
                source={{ uri: item.url }}
                style={styles.gridPhoto}
                contentFit="cover"
              />
              <View style={styles.photoMeta}>
                <Text style={[typography.caption, styles.photoDate]}>{item.date}</Text>
                <Text style={[typography.bodySmall, styles.photoCaption]} numberOfLines={2}>
                  {item.caption}
                </Text>
              </View>
            </GlassCard>
          ))}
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
  subtitle: {
    color: colors.light.textSecondary,
    marginTop: 4,
  },
  flashbackCard: {
    marginBottom: spacing.lg,
    padding: spacing.md,
  },
  flashbackHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  flashbackYear: {
    fontSize: 12,
    color: colors.light.textSecondary,
    fontWeight: '600',
  },
  flashbackImage: {
    width: '100%',
    height: 180,
    borderRadius: borderRadius.lg,
    marginBottom: spacing.sm,
  },
  flashbackCaption: {
    color: colors.light.text,
    fontStyle: 'italic',
  },
  filterRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  gridItem: {
    width: PHOTO_SIZE,
    padding: spacing.xs + 2,
  },
  gridPhoto: {
    width: '100%',
    height: PHOTO_SIZE - 20,
    borderRadius: borderRadius.md,
  },
  photoMeta: {
    paddingTop: spacing.xs,
  },
  photoDate: {
    color: colors.light.primaryDark,
    fontSize: 10,
    fontWeight: '700',
  },
  photoCaption: {
    color: colors.light.text,
    fontSize: 12,
    marginTop: 2,
  },
});
