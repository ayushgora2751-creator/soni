export interface AnimeWallpaper {
  id: string;
  name: string;
  tagline: string;
  category: 'romantic' | 'night' | 'sunset' | 'nature' | 'lofi';
  gradientColors: [string, string, string];
  overlayOpacity: number;
  particles: string[]; // Emojis / symbols for floating particles
  accentColor: string;
  cardBackground: string;
  bubblePartner: string;
  bubbleMe: string;
}

export const ANIME_WALLPAPERS: AnimeWallpaper[] = [
  {
    id: 'shinkai-twilight',
    name: 'Shinkai Twilight',
    tagline: 'Your Name Comet & Starlit Sky',
    category: 'romantic',
    gradientColors: ['#171026', '#2D1B4E', '#5D2E68'],
    overlayOpacity: 0.85,
    particles: ['✨', '💫', '🌠', '💜'],
    accentColor: '#FF75A9',
    cardBackground: 'rgba(35, 20, 50, 0.72)',
    bubblePartner: 'rgba(55, 30, 85, 0.75)',
    bubbleMe: 'rgba(233, 77, 145, 0.85)',
  },
  {
    id: 'sakura-blossom',
    name: 'Sakura Sanctuary',
    tagline: 'Cherry Blossom Spring Breeze',
    category: 'nature',
    gradientColors: ['#2A1824', '#55223A', '#8F395A'],
    overlayOpacity: 0.82,
    particles: ['🌸', '🌺', '🍃', '💖'],
    accentColor: '#FFA8C5',
    cardBackground: 'rgba(45, 20, 35, 0.7)',
    bubblePartner: 'rgba(80, 35, 60, 0.75)',
    bubbleMe: 'rgba(255, 117, 169, 0.85)',
  },
  {
    id: 'golden-sunset',
    name: 'Anime Rooftop Sunset',
    tagline: 'Golden Hour Lover’s Confession',
    category: 'sunset',
    gradientColors: ['#1F1124', '#4D1B36', '#9E4348'],
    overlayOpacity: 0.85,
    particles: ['🌇', '🍂', '✨', '🧡'],
    accentColor: '#FF9E64',
    cardBackground: 'rgba(40, 20, 30, 0.72)',
    bubblePartner: 'rgba(70, 30, 45, 0.75)',
    bubbleMe: 'rgba(220, 80, 95, 0.85)',
  },
  {
    id: 'midnight-tokyo',
    name: 'Midnight Tokyo Lights',
    tagline: 'Rainy City Glow & Neon Reflections',
    category: 'night',
    gradientColors: ['#0B0E1B', '#161F38', '#253A68'],
    overlayOpacity: 0.88,
    particles: ['🏙️', '☔', '🔷', '✨'],
    accentColor: '#70A6FF',
    cardBackground: 'rgba(15, 25, 45, 0.75)',
    bubblePartner: 'rgba(30, 45, 80, 0.75)',
    bubbleMe: 'rgba(121, 86, 200, 0.85)',
  },
  {
    id: 'ghibli-meadow',
    name: 'Ghibli Starlit Meadow',
    tagline: 'Howl’s Secret Flower Sanctuary',
    category: 'nature',
    gradientColors: ['#101C1B', '#1C3633', '#2F5752'],
    overlayOpacity: 0.84,
    particles: ['🍀', '🦋', '🌼', '✨'],
    accentColor: '#6EE7B7',
    cardBackground: 'rgba(20, 40, 35, 0.72)',
    bubblePartner: 'rgba(35, 65, 58, 0.75)',
    bubbleMe: 'rgba(46, 139, 115, 0.85)',
  },
  {
    id: 'lofi-bedroom',
    name: 'Lofi Midnight Melody',
    tagline: 'Cozy Bedroom & Late Night Talks',
    category: 'lofi',
    gradientColors: ['#1A162B', '#2C2245', '#48376E'],
    overlayOpacity: 0.86,
    particles: ['☕', '🎧', '🌙', '💜'],
    accentColor: '#B69CFF',
    cardBackground: 'rgba(32, 24, 52, 0.72)',
    bubblePartner: 'rgba(50, 38, 78, 0.75)',
    bubbleMe: 'rgba(142, 108, 239, 0.85)',
  },
];
