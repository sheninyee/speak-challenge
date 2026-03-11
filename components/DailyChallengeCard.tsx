import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Typography } from '@/constants/Typography';
import { Colors } from '@/constants/Colors';
import { CHALLENGES, getCurrentDay, getStreak, isTodayDone } from '@/data/challenges';

export default function DailyChallengeCard() {
  return (
    <View style={styles.container}>
      <Text style={Typography.h2}>Today's Todo</Text>
      <View style={styles.todoList}>
        {CHALLENGES.map((challenge, index) => {
          const currentDay = getCurrentDay(challenge);
          const streak = getStreak(challenge);
          const done = isTodayDone(challenge);
          return (
            <Pressable key={index} style={styles.todoBox}>
              {done && (
                <View style={styles.doneOverlay}>
                  <View style={styles.checkCircle}>
                    <Text style={styles.checkMark}>✓</Text>
                  </View>
                </View>
              )}
              <View style={done ? [styles.inner, styles.dimmed] : styles.inner}>
                <View style={styles.dayBadge}>
                  <Text style={styles.dayLabel}>Day</Text>
                  <Text style={styles.dayNumber}>{currentDay}</Text>
                </View>
                <View style={styles.todoContent}>
                  <Text style={styles.todoDescription}>
                    {challenge.totalDays} day {challenge.type} speaking challenge
                  </Text>
                  <Text style={styles.todoProgress}>
                    {currentDay} of {challenge.totalDays} days
                  </Text>
                </View>
                <View style={styles.streakBadge}>
                  <Text style={styles.streakFire}>🔥</Text>
                  <Text style={styles.streakCount}>{streak}</Text>
                </View>
              </View>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  todoList: {
    marginTop: 12,
    flexDirection: 'row',
    gap: 10,
  },
  todoBox: {
    flex: 1,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.divider,
    borderRadius: 8,
    padding: 14,
    position: 'relative',
    overflow: 'hidden',
  },
  doneOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(34, 197, 94, 0.12)',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
  },
  checkCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#22C55E',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkMark: {
    color: '#FFFFFF',
    fontSize: 26,
    fontWeight: '700',
  },
  inner: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  dimmed: {
    opacity: 0.35,
  },
  dayBadge: {
    alignItems: 'center',
    marginBottom: 10,
  },
  dayLabel: {
    fontSize: 11,
    fontWeight: '500',
    color: Colors.secondaryText,
    textTransform: 'uppercase',
  },
  dayNumber: {
    fontSize: 26,
    fontWeight: '700',
    color: Colors.primaryText,
    lineHeight: 30,
  },
  todoContent: {
    alignItems: 'center',
  },
  todoDescription: {
    fontSize: 12,
    fontWeight: '500',
    color: Colors.primaryText,
    lineHeight: 16,
    textAlign: 'center',
  },
  todoProgress: {
    fontSize: 11,
    color: Colors.secondaryText,
    marginTop: 4,
  },
  streakBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    backgroundColor: Colors.tipBackground,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
    gap: 3,
  },
  streakFire: {
    fontSize: 12,
  },
  streakCount: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.primaryText,
  },
});
