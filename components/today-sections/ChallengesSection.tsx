import React from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { router } from 'expo-router';
import { Colors } from '@/constants/Colors';
import { Typography } from '@/constants/Typography';
import ProgressTimeline from '@/components/today-sections/ProgressTimeline';
import LeaderboardPreview from '@/components/today-sections/LeaderboardPreview';
import { CHALLENGES, getMissedRemaining, getStreak } from '@/data/challenges';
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
  if (status === 'current') {
    return (
      <View style={[styles.dayCircle, styles.dayCurrent]}>
        <View style={styles.innerDot} />
      </View>
    );
  }
  return <View style={[styles.dayCircle, styles.dayFuture]} />;
}

export default function ChallengesSection() {
  return (
    <View style={styles.container}>
      <Text style={Typography.h1}>Your Challenges</Text>

      {CHALLENGES.map((challenge, index) => {
        const remaining = getMissedRemaining(challenge);
        const streak = getStreak(challenge);
        return (
          <View key={index} style={styles.challengeBox}>
            <View style={styles.challengeHeader}>
              <View>
                <Text style={styles.groupName}>{challenge.groupName}</Text>
                <Text style={styles.challengeTitle}>
                  {challenge.totalDays} day {challenge.type} challenge
                </Text>
              </View>
              <View style={styles.streakBadge}>
                <Text style={styles.streakFire}>🔥</Text>
                <Text style={styles.streakCount}>{streak}</Text>
              </View>
            </View>

            <View style={styles.daysRow}>
              <Text style={styles.dayLabel}>Day</Text>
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

            <View style={styles.messageArea}>
              <Text style={styles.encouragement}>You're doing great!</Text>
              <Text style={styles.warning}>
                If you miss {remaining} more day{remaining !== 1 ? 's' : ''}, you'll be kicked from {challenge.groupName}
              </Text>
            </View>
          </View>
        );
      })}
      <Pressable style={styles.pastLink} onPress={() => router.push('/past-challenges')}>
        <Text style={styles.pastLinkText}>View Past Challenges</Text>
      </Pressable>
      <View style={styles.sectionDivider} />
      <ProgressTimeline />
      <View style={styles.sectionDivider} />
      <LeaderboardPreview />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingTop: 0,
  },
  challengeBox: {
    borderWidth: 1,
    borderColor: Colors.divider,
    borderRadius: 8,
    padding: 16,
    marginTop: 16,
  },
  challengeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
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
  },
  streakBadge: {
    flexDirection: 'row',
    alignItems: 'center',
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
  daysRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dayLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.secondaryText,
    marginRight: 12,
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
  dayCurrent: {
    borderWidth: 2,
    borderColor: Colors.primaryText,
  },
  innerDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.primaryText,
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
  messageArea: {
    marginTop: 14,
  },
  encouragement: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.primaryText,
  },
  warning: {
    fontSize: 13,
    color: Colors.secondaryText,
    marginTop: 4,
  },
  pastLink: {
    marginTop: 16,
    alignItems: 'center',
  },
  pastLinkText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.primaryText,
    textDecorationLine: 'underline',
  },
  sectionDivider: {
    height: 1,
    backgroundColor: Colors.divider,
    marginTop: 20,
    marginBottom: 4,
  },
});
