import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '@/constants/Colors';
import { Typography } from '@/constants/Typography';
import { WEEKLY_DAYS } from '@/data/challenges';

export default function ProgressTimeline() {
  return (
    <View style={styles.container}>
      <Text style={Typography.h3}>This Week</Text>
      <View style={styles.timeline}>
        {WEEKLY_DAYS.map((day, index) => (
          <View key={day.label} style={styles.dayRow}>
            <View style={styles.iconColumn}>
              <View style={[styles.circle, day.done && styles.circleDone]}>
                {day.done && <Text style={styles.checkmark}>✓</Text>}
              </View>
              {index < WEEKLY_DAYS.length - 1 && <View style={styles.line} />}
            </View>
            <Text style={[styles.dayLabel, day.done && styles.dayLabelDone]}>
              {day.label}
            </Text>
          </View>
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
  timeline: {
    marginTop: 12,
    marginLeft: 8,
  },
  dayRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  iconColumn: {
    alignItems: 'center',
    width: 24,
  },
  circle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1.5,
    borderColor: '#CCCCCC',
    alignItems: 'center',
    justifyContent: 'center',
  },
  circleDone: {
    borderColor: Colors.primaryText,
    backgroundColor: Colors.primaryText,
  },
  checkmark: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  line: {
    width: 1.5,
    height: 16,
    backgroundColor: '#CCCCCC',
  },
  dayLabel: {
    marginLeft: 12,
    fontSize: 14,
    color: Colors.secondaryText,
    lineHeight: 22,
  },
  dayLabelDone: {
    color: Colors.primaryText,
    fontWeight: '500',
  },
});
