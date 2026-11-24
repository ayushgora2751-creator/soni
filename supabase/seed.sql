-- Seed Data: Sample Game Prompts, Daily Challenges & Curated Content

-- Curated Truth or Dare Database
CREATE TABLE IF NOT EXISTS public.curated_game_questions (
    id SERIAL PRIMARY KEY,
    game_type TEXT NOT NULL,
    category TEXT NOT NULL,
    question TEXT NOT NULL,
    option_a TEXT,
    option_b TEXT
);

INSERT INTO public.curated_game_questions (game_type, category, question, option_a, option_b) VALUES
-- Truth
('truth', 'romantic', 'What was the exact moment you realized you had feelings for me?', NULL, NULL),
('truth', 'romantic', 'What is one little quirk of mine that secretly makes your heart melt?', NULL, NULL),
('truth', 'romantic', 'If we could relive any single day together from our past, which would it be?', NULL, NULL),
('truth', 'deep', 'What is a dream you haven''t shared with anyone else yet?', NULL, NULL),
('truth', 'deep', 'In what way has our relationship helped you grow the most?', NULL, NULL),
('truth', 'funny', 'What was your honest first impression of me the day we met?', NULL, NULL),
('truth', 'funny', 'What is the silliest thing you have done to impress me?', NULL, NULL),

-- Dare
('dare', 'romantic', 'Whisper the sweetest compliment into my ear with your eyes closed.', NULL, NULL),
('dare', 'romantic', 'Slow dance with me for 60 seconds with no music playing.', NULL, NULL),
('dare', 'funny', 'Make me laugh in 30 seconds using only facial expressions without making a sound.', NULL, NULL),
('dare', 'funny', 'Give your best dramatic imitation of the way I act when I get hungry.', NULL, NULL),

-- Would You Rather
('would_you_rather', 'romantic', 'Would you rather spend a cozy rainy weekend indoors or a spontaneous road trip under the stars?', 'Cozy rainy weekend indoors', 'Spontaneous road trip under the stars'),
('would_you_rather', 'romantic', 'Would you rather receive an unexpected handwritten love letter or surprise breakfast in bed?', 'Handwritten love letter', 'Breakfast in bed'),
('would_you_rather', 'dream', 'Would you rather build our dream cottage by the sea or a modern cabin in the mountains?', 'Cottage by the sea', 'Cabin in the mountains'),
('would_you_rather', 'fun', 'Would you rather always match outfits in public or only be allowed to communicate in song lyrics for a day?', 'Always match outfits', 'Song lyrics only'),

-- Compatibility Quiz Questions
('compatibility', 'love_language', 'How do you best feel loved and cherished on a rough day?', 'A warm hug and quiet presence', 'Acts of service like cooking or making tea'),
('compatibility', 'vacation', 'What is your ideal couples vacation pace?', 'Relaxing by the beach with books & sunsets', 'Exploring hidden cafes, hikes & adventures'),
('compatibility', 'communication', 'When we have a small disagreement, what is your preferred style?', 'Talk it out immediately with honest affection', 'Take 15 minutes to cool down then reconnect gently')
ON CONFLICT DO NOTHING;
