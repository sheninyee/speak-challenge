import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '@/constants/Colors';
import { Typography } from '@/constants/Typography';
import ProgressTimeline from '@/components/ProgressTimeline';
import LeaderboardPreview from '@/components/LeaderboardPreview';

type DayStatus = 'complete' | 'incomplete' | 'current' | 'future';

interface Challenge {
  totalDays: number;
  type: string;
  groupName: string;
  days: DayStatus[];
  missableDays: number;
}

function validateChallenge(challenge: Challenge): Challenge {
  if (!challenge.groupName || challenge.groupName.trim().length === 0) {
    throw new Error('Challenge group must have a name');
  }
  if (challenge.missableDays < 0) {
    throw new Error('Missable days must be greater than or equal to 0');
  }
  return challenge;
}

const CHALLENGES: Challenge[] = [
  validateChallenge({
    totalDays: 7,
    type: 'impromptu',
    groupName: 'Morning Speakers',
    days: ['complete', 'complete', 'complete', 'incomplete', 'complete', 'current', 'future'],
    missableDays: 1,
  }),
  validateChallenge({
    totalDays: 14,
    type: 'persuasive',
    groupName: 'Debate Club',
    days: [
      'complete', 'complete', 'complete', 'complete', 'complete', 'incomplete', 'complete',
      'complete', 'complete', 'current', 'future', 'future', 'future', 'future',
    ],
    missableDays: 2,
  }),
  validateChallenge({
    totalDays: 5,
    type: 'storytelling',
    groupName: 'Story Circle',
    days: ['complete', 'complete', 'current', 'future', 'future'],
    missableDays: 1,
  }),
];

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

function getMissedRemaining(challenge: Challenge): number {
  const missed = challenge.days.filter((d) => d === 'incomplete').length;
  return Math.max(0, challenge.missableDays - missed);
}

export default function ChallengesScreen() {
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.container}>
          <Text style={Typography.h1}>Your Challenges</Text>

          {CHALLENGES.map((challenge, index) => {
            const remaining = getMissedRemaining(challenge);
            return (
              <View key={index} style={styles.challengeBox}>
                <Text style={styles.groupName}>{challenge.groupName}</Text>
                <Text style={styles.challengeTitle}>
                  {challenge.totalDays} day {challenge.type} challenge
                </Text>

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
          <View style={styles.sectionDivider} />
          <ProgressTimeline />
          <View style={styles.sectionDivider} />
          <LeaderboardPreview />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scroll: {
    flex: 1,
  },
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: Colors.background,
  },
  challengeBox: {
    borderWidth: 1,
    borderColor: Colors.divider,
    borderRadius: 8,
    padding: 16,
    marginTop: 16,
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
    marginBottom: 12,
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
  sectionDivider: {
    height: 1,
    backgroundColor: Colors.divider,
    marginTop: 20,
    marginBottom: 4,
  },
});
