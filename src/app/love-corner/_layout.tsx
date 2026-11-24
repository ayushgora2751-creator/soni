import { Stack } from 'expo-router';

export default function LoveCornerLayout() {
  return (
    <Stack screenOptions={{ headerShown: false, animation: 'slide_from_right' }}>
      <Stack.Screen name="love-letters" />
      <Stack.Screen name="virtual-gifts" />
    </Stack>
  );
}
