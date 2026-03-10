import React from 'react';
import { ScrollView, View, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '@/constants/Colors';
import GreetingHeader from '@/components/GreetingHeader';
import DailyChallengeCard from '@/components/DailyChallengeCard';
import StatsRow from '@/components/StatsRow';
import DailyTip from '@/components/DailyTip';
import ChallengesSection from '@/components/ChallengesSection';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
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
