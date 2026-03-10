import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Colors } from '@/constants/Colors';
import { Typography } from '@/constants/Typography';

const LEADERS = [
  { name: 'Sarah M.', streak: 45, initials: 'SM' },
  { name: 'James K.', streak: 38, initials: 'JK' },
  { name: 'Priya R.', streak: 31, initials: 'PR' },
];

export default function LeaderboardPreview() {
  return (
    <View style={styles.container}>
      <Text style={Typography.h3}>Leaderboard</Text>
      {LEADERS.map((user, index) => (
        <View
          key={user.name}
          style={[
            styles.row,
            index < LEADERS.length - 1 && styles.rowBorder,
          ]}
        >
          <Text style={styles.rank}>{index + 1}</Text>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{user.initials}</Text>
          </View>
          <Text style={styles.name}>{user.name}</Text>
          <Text style={styles.streak}>{user.streak} days</Text>
        </View>
      ))}
      <Pressable style={styles.link}>
        <Text style={styles.linkText}>View Full Leaderboard</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
  },
  rowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.divider,
  },
  rank: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.primaryText,
    width: 24,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.tipBackground,
    borderWidth: 1,
    borderColor: Colors.divider,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  avatarText: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.primaryText,
  },
  name: {
    flex: 1,
    fontSize: 14,
    fontWeight: '500',
    color: Colors.primaryText,
  },
  streak: {
    fontSize: 13,
    color: Colors.secondaryText,
  },
  link: {
    marginTop: 8,
    alignItems: 'center',
  },
  linkText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.primaryText,
    textDecorationLine: 'underline',
  },
});
