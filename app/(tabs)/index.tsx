import React from 'react';
import { ScrollView, View, Text, StyleSheet, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Colors } from '@/constants/Colors';
import GreetingHeader from '@/components/GreetingHeader';
import DailyChallengeCard from '@/components/DailyChallengeCard';
import StatsRow from '@/components/StatsRow';
import DailyTip from '@/components/DailyTip';
import ChallengesSection from '@/components/ChallengesSection';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      {/* DEV LINK */}
      <Pressable style={styles.devLink} onPress={() => router.push('/auth')}>
        <Text style={styles.devLinkText}>DEV</Text>
      </Pressable>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <GreetingHeader name="Alex" />
        <View style={styles.divider} />
        <DailyChallengeCard />
        <View style={styles.divider} />
        <StatsRow />
        <View style={styles.divider} />
        <DailyTip />
        <View style={styles.divider} />
        <ChallengesSection />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  devLink: {
    position: 'absolute',
    top: 16,
    right: 20,
    zIndex: 10,
    backgroundColor: Colors.primaryText,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 4,
  },
  devLinkText: {
    color: Colors.background,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1,
  },
  scroll: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    paddingBottom: 32,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.divider,
    marginHorizontal: 20,
  },
});
