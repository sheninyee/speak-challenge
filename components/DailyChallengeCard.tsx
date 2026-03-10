import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Typography } from '@/constants/Typography';
import { Colors } from '@/constants/Colors';

const TODOS = [
  {
    dayLabel: 'Day',
    dayCurrent: 4,
    dayTotal: 7,
    description: '7 day impromptu speaking challenge',
    streak: 2,
  },
  {
    dayLabel: 'Day',
    dayCurrent: 7,
    dayTotal: 14,
    description: '14 day persuasive speaking challenge',
    streak: 3,
  },
  {
    dayLabel: 'Day',
    dayCurrent: 2,
    dayTotal: 5,
    description: '5 day storytelling challenge',
    streak: 2,
  },
];

export default function DailyChallengeCard() {
  return (
    <View style={styles.container}>
      <Text style={Typography.h2}>Today's Todo</Text>
      <View style={styles.todoList}>
        {TODOS.map((todo, index) => (
          <Pressable key={index} style={styles.todoBox}>
            <View style={styles.dayBadge}>
              <Text style={styles.dayLabel}>{todo.dayLabel}</Text>
              <Text style={styles.dayNumber}>{todo.dayCurrent}</Text>
            </View>
            <View style={styles.todoContent}>
              <Text style={styles.todoDescription}>{todo.description}</Text>
              <Text style={styles.todoProgress}>
                {todo.dayCurrent} of {todo.dayTotal} days
              </Text>
            </View>
            <View style={styles.streakBadge}>
              <Text style={styles.streakFire}>🔥</Text>
              <Text style={styles.streakCount}>{todo.streak}</Text>
            </View>
          </Pressable>
        ))}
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
