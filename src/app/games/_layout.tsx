import { Stack } from 'expo-router';

export default function GamesLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen name="together-we-win" />
      <Stack.Screen name="truth-or-dare" />
      <Stack.Screen name="would-you-rather" />
      <Stack.Screen name="compatibility-quiz" />
      <Stack.Screen name="guess-my-answer" />
      <Stack.Screen name="love-memory-quiz" />
      <Stack.Screen name="rapid-fire" />
      <Stack.Screen name="daily-challenge" />
    </Stack>
  );
}
