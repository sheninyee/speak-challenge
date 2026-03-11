import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Typography } from '@/constants/Typography';
import { Colors } from '@/constants/Colors';
import { getDayStreak, getWeeklyProgress, getGlobalRank } from '@/data/challenges';

export default function StatsRow() {
  const streak = getDayStreak();
  const week = getWeeklyProgress();
  const rank = getGlobalRank();

  return (
    <View style={styles.container}>
      <View style={styles.stat}>
        <Text style={Typography.statNumber}>{streak}</Text>
        <Text style={Typography.statLabel}>Day Streak</Text>
      </View>
      <View style={styles.divider} />
      <View style={styles.stat}>
        <Text style={Typography.statNumber}>{week.done}/{week.total}</Text>
        <Text style={Typography.statLabel}>This Week</Text>
      </View>
      <View style={styles.divider} />
      <View style={styles.stat}>
        <Text style={Typography.statNumber}>{rank}</Text>
        <Text style={Typography.statLabel}>Global Rank</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    marginHorizontal: 20,
    paddingVertical: 20,
    alignItems: 'center',
  },
  stat: {
    flex: 1,
    alignItems: 'center',
  },
  divider: {
    width: 1,
    height: 40,
    backgroundColor: Colors.divider,
  },
});
