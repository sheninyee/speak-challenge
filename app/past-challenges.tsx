import React from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Colors } from '@/constants/Colors';
import { Typography } from '@/constants/Typography';
import { PAST_CHALLENGES } from '@/data/challenges';
import type { DayStatus } from '@/data/challenges';

function DayIcon({ status }: { status: DayStatus }) {
  if (status === 'complete') {
    return (
      <View style={[styles.dayCircle, styles.dayComplete]}>
        <Text style={styles.checkText}>✓</Text>
      </View>
    );
  }
  if (status === 'incomplete') {
    return (
      <View style={[styles.dayCircle, styles.dayIncomplete]}>
        <Text style={styles.xText}>✕</Text>
      </View>
    );
  }
  return <View style={[styles.dayCircle, styles.dayFuture]} />;
}

export default function PastChallengesScreen() {
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backText}>← Back</Text>
        </Pressable>
        <Text style={Typography.h1}>Past Challenges</Text>
      </View>
      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        {PAST_CHALLENGES.length === 0 ? (
          <Text style={styles.empty}>No past challenges yet.</Text>
        ) : (
          PAST_CHALLENGES.map((challenge, index) => {
            const completed = challenge.days.filter((d) => d === 'complete').length;
            const total = challenge.totalDays;
            return (
              <View key={index} style={styles.challengeBox}>
                <Text style={styles.groupName}>{challenge.groupName}</Text>
                <Text style={styles.challengeTitle}>
                  {challenge.totalDays} day {challenge.type} challenge
                </Text>
                <Text style={styles.summary}>
                  Completed {completed} of {total} days
                </Text>

                <ScrollView
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={styles.daysScroll}
                >
                  {challenge.days.map((status, dayIndex) => (
                    <View key={dayIndex} style={styles.dayItem}>
                      <Text style={styles.dayNumber}>{dayIndex + 1}</Text>
                      <DayIcon status={status} />
                    </View>
                  ))}
                </ScrollView>
              </View>
            );
          })
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    padding: 20,
    paddingBottom: 12,
  },
  backButton: {
    marginBottom: 12,
  },
  backText: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.primaryText,
  },
  scroll: {
    flex: 1,
    paddingHorizontal: 20,
  },
  empty: {
    fontSize: 14,
    color: Colors.secondaryText,
    marginTop: 20,
    textAlign: 'center',
  },
  challengeBox: {
    borderWidth: 1,
    borderColor: Colors.divider,
    borderRadius: 8,
    padding: 16,
    marginBottom: 16,
  },
  groupName: {
    fontSize: 12,
    fontWeight: '500',
    color: Colors.secondaryText,
    marginBottom: 4,
  },
  challengeTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.primaryText,
    marginBottom: 6,
  },
  summary: {
    fontSize: 13,
    color: Colors.secondaryText,
    marginBottom: 12,
  },
  daysScroll: {
    gap: 8,
    alignItems: 'center',
  },
  dayItem: {
    alignItems: 'center',
    gap: 4,
  },
  dayNumber: {
    fontSize: 11,
    color: Colors.secondaryText,
    fontWeight: '500',
  },
  dayCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dayComplete: {
    backgroundColor: '#22C55E',
  },
  dayIncomplete: {
    backgroundColor: '#EF4444',
  },
  dayFuture: {
    borderWidth: 1.5,
    borderColor: '#CCCCCC',
  },
  checkText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  xText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
});
