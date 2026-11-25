import { Stack } from 'expo-router';

export default function GamesLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
      }}
    >
      {/* Special Signature Co-op Games */}
      <Stack.Screen name="together-we-win" />
      <Stack.Screen name="heart-catcher" />
      <Stack.Screen name="two-sided-maze" />
      <Stack.Screen name="love-bridge" />
      <Stack.Screen name="couple-race" />
      <Stack.Screen name="balloon-pop" />

      {/* Text & Conversation Games */}
      <Stack.Screen name="truth-or-dare" />
      <Stack.Screen name="would-you-rather" />
      <Stack.Screen name="who-knows-whom-better" />
      <Stack.Screen name="twenty-questions" />
      <Stack.Screen name="guess-the-word" />
      <Stack.Screen name="never-have-i-ever" />
      <Stack.Screen name="finish-my-sentence" />
      <Stack.Screen name="two-truths-and-a-lie" />
      <Stack.Screen name="compatibility-quiz" />
      <Stack.Screen name="this-or-that" />
      <Stack.Screen name="guess-my-answer" />
      <Stack.Screen name="word-association" />
      <Stack.Screen name="love-memory-quiz" />
      <Stack.Screen name="rapid-fire" />
      <Stack.Screen name="build-a-story" />
      <Stack.Screen name="guess-the-song" />
      <Stack.Screen name="daily-challenge" />

      {/* Interactive & Classic Board Games */}
      <Stack.Screen name="tic-tac-toe" />
      <Stack.Screen name="connect-four" />
      <Stack.Screen name="rock-paper-scissors" />
      <Stack.Screen name="hangman" />
      <Stack.Screen name="snakes-and-ladders" />
      <Stack.Screen name="chess" />
      <Stack.Screen name="checkers" />
      <Stack.Screen name="memory-match" />
      <Stack.Screen name="game-2048" />
      <Stack.Screen name="minesweeper" />
      <Stack.Screen name="word-search" />
      <Stack.Screen name="battleship" />
      <Stack.Screen name="dots-and-boxes" />
      <Stack.Screen name="four-pics-one-word" />
      <Stack.Screen name="ludo" />
      <Stack.Screen name="jigsaw-puzzle" />
      <Stack.Screen name="whack-a-mole" />
      <Stack.Screen name="reaction-challenge" />
      <Stack.Screen name="color-match" />
      <Stack.Screen name="maze-challenge" />
    </Stack>
  );
}
