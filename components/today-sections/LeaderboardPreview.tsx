import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { router } from 'expo-router';
import { Colors } from '@/constants/Colors';
import { Typography } from '@/constants/Typography';
import { LEADERBOARD } from '@/data/challenges';

function renderRow(user: typeof LEADERBOARD[number], rank: number, showBorder: boolean) {
  return (
    <View
      key={user.name}
      style={[
        styles.row,
        showBorder && styles.rowBorder,
        user.isCurrentUser && styles.currentUserRow,
      ]}
    >
      <Text style={styles.rank}>{rank}</Text>
      <View style={[styles.avatar, user.isCurrentUser && styles.currentUserAvatar]}>
        <Text style={[styles.avatarText, user.isCurrentUser && styles.currentUserAvatarText]}>
          {user.initials}
        </Text>
      </View>
      <Text style={[styles.name, user.isCurrentUser && styles.currentUserName]}>
        {user.name}{user.isCurrentUser ? ' (You)' : ''}
      </Text>
      <Text style={styles.completed}>{user.challengesCompleted} completed</Text>
    </View>
  );
}

export default function LeaderboardPreview() {
  const top5 = LEADERBOARD.slice(0, 5);
  const currentUserIndex = LEADERBOARD.findIndex((u) => u.isCurrentUser);
  const userInTop5 = currentUserIndex !== -1 && currentUserIndex < 5;

  return (
    <View style={styles.container}>
      <Text style={Typography.h3}>Leaderboard</Text>
      {top5.map((user, index) => renderRow(user, index + 1, index < top5.length - 1))}
      {!userInTop5 && currentUserIndex !== -1 && (
        <>
          <View style={styles.dotsContainer}>
            <Text style={styles.dotLine}>·</Text>
            <Text style={styles.dotLine}>·</Text>
            <Text style={styles.dotLine}>·</Text>
          </View>
          {renderRow(LEADERBOARD[currentUserIndex], currentUserIndex + 1, false)}
        </>
      )}
      <Pressable style={styles.link} onPress={() => router.push('/leaderboard')}>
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
  currentUserRow: {
    backgroundColor: Colors.tipBackground,
    borderRadius: 8,
    paddingHorizontal: 8,
    marginHorizontal: -8,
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
  currentUserAvatar: {
    backgroundColor: Colors.primaryText,
    borderColor: Colors.primaryText,
  },
  avatarText: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.primaryText,
  },
  currentUserAvatarText: {
    color: Colors.background,
  },
  name: {
    flex: 1,
    fontSize: 14,
    fontWeight: '500',
    color: Colors.primaryText,
  },
  currentUserName: {
    fontWeight: '700',
  },
  completed: {
    fontSize: 13,
    color: Colors.secondaryText,
  },
  dotsContainer: {
    alignItems: 'center',
    paddingVertical: 8,
  },
  dotLine: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.secondaryText,
    lineHeight: 16,
    textAlign: 'center',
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
