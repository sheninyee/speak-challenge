import React, { useMemo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '@/constants/Colors';
import { Typography } from '@/constants/Typography';

const TIPS = [
  'Pause before key points. A 2-second pause creates emphasis and gives your audience time to absorb what you just said.',
  'Make eye contact with one person at a time for 3-5 seconds before moving on. It builds trust and makes your delivery feel personal.',
  'Start with a question or a bold statement. The first 10 seconds determine whether your audience will pay attention.',
  'Vary your vocal pace. Speed up during exciting moments and slow down for important ideas to keep listeners engaged.',
  'Use the "rule of three" — group your ideas into three points. Our brains naturally find patterns of three satisfying and memorable.',
  'Record yourself speaking and watch it back. You\'ll catch filler words, awkward gestures, and pacing issues you never noticed live.',
  'Breathe from your diaphragm, not your chest. Deep belly breaths give you a stronger, steadier voice and calm your nerves.',
  'Replace filler words like "um" and "uh" with silence. A confident pause is far more powerful than a nervous filler.',
  'Tell stories instead of listing facts. People remember narratives 22 times better than data alone.',
  'Use open hand gestures at waist height. It signals confidence and openness, while crossed arms or pockets signal defensiveness.',
  'Practice your opening and closing more than anything else. These are the moments your audience remembers most.',
  'Smile before you start speaking. It relaxes your face, warms your tone, and makes the audience more receptive.',
  'Project your voice to the back of the room. Even with a microphone, speaking with intention makes you sound more authoritative.',
  'Embrace nervousness as excitement. The physical sensations are identical — reframing anxiety as energy improves performance.',
  'End on a call to action, not a summary. Tell your audience exactly what you want them to do next.',
];

/**
 * Picks a tip for today that hasn't been used in the past 7 days.
 * Uses a date-based seed so the same tip shows all day, and a rolling
 * window to prevent repetition within a week.
 */
function getTodayTip(): string {
  const today = new Date();
  const daysSinceEpoch = Math.floor(today.getTime() / (1000 * 60 * 60 * 24));

  // Determine which tips were "used" in the past 7 days
  const recentIndices = new Set<number>();
  for (let d = 1; d <= 7; d++) {
    const pastSeed = daysSinceEpoch - d;
    recentIndices.add(pickFromSeed(pastSeed, TIPS.length, new Set()));
  }

  return TIPS[pickFromSeed(daysSinceEpoch, TIPS.length, recentIndices)];
}

/** Deterministic pick that avoids indices in the exclude set. */
function pickFromSeed(seed: number, count: number, exclude: Set<number>): number {
  // Simple hash to get a starting index
  let hash = Math.abs(((seed * 2654435761) >>> 0) % count);

  // If excluded, walk forward until we find an available one
  const available = count - exclude.size;
  if (available <= 0) return hash; // fallback if all excluded

  let attempts = 0;
  while (exclude.has(hash) && attempts < count) {
    hash = (hash + 1) % count;
    attempts++;
  }

  return hash;
}

export default function DailyTip() {
  const tip = useMemo(() => getTodayTip(), []);

  return (
    <View style={styles.container}>
      <Text style={Typography.h3}>Daily Tip</Text>
      <View style={styles.tipBox}>
        <Text style={styles.tipText}>{tip}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  tipBox: {
    marginTop: 10,
    backgroundColor: Colors.tipBackground,
    padding: 16,
    borderRadius: 8,
  },
  tipText: {
    fontSize: 14,
    color: Colors.primaryText,
    lineHeight: 20,
  },
});
