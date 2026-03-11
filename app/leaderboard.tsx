import React, { useRef, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Colors } from '@/constants/Colors';
import { Typography } from '@/constants/Typography';
import { LEADERBOARD } from '@/data/challenges';

const ROW_HEIGHT = 60;

export default function LeaderboardScreen() {
  const scrollRef = useRef<ScrollView>(null);
  const currentUserIndex = LEADERBOARD.findIndex((u) => u.isCurrentUser);

  useEffect(() => {
    if (currentUserIndex > 0 && scrollRef.current) {
      // Scroll so the user's row is visible near the top
      const offset = Math.max(0, (currentUserIndex - 1) * ROW_HEIGHT);
      setTimeout(() => {
        scrollRef.current?.scrollTo({ y: offset, animated: true });
      }, 300);
    }
  }, [currentUserIndex]);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backText}>← Back</Text>
        </Pressable>
        <Text style={Typography.h1}>Leaderboard</Text>
      </View>
      <ScrollView ref={scrollRef} style={styles.scroll} showsVerticalScrollIndicator={false}>
        {LEADERBOARD.map((user, index) => (
          <View
            key={user.name}
            style={[
              styles.row,
              index < LEADERBOARD.length - 1 && styles.rowBorder,
              user.isCurrentUser && styles.currentUserRow,
            ]}
          >
            <Text style={styles.rank}>{index + 1}</Text>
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
        ))}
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
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    height: ROW_HEIGHT,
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
    width: 28,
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
});
