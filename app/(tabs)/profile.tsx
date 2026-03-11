import React, { useEffect, useRef, useMemo } from 'react';
import { View, Text, StyleSheet, Pressable, Animated, Easing } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '@/constants/Colors';
import { Typography } from '@/constants/Typography';
import { getTotalChallengesCompleted, getTotalDaysActive, getTimesInTop5 } from '@/data/challenges';

const ADJECTIVES = [
  'Happy', 'Brave', 'Clever', 'Gentle', 'Mighty', 'Swift', 'Calm', 'Bold',
  'Bright', 'Witty', 'Noble', 'Fierce', 'Jolly', 'Wise', 'Lucky', 'Zesty',
  'Mellow', 'Daring', 'Lively', 'Snappy', 'Cosmic', 'Fuzzy', 'Radiant', 'Peppy',
];

const ANIMALS = [
  'Panda', 'Fox', 'Owl', 'Tiger', 'Dolphin', 'Eagle', 'Wolf', 'Bear',
  'Hawk', 'Otter', 'Lion', 'Falcon', 'Koala', 'Lynx', 'Raven', 'Gecko',
  'Penguin', 'Jaguar', 'Badger', 'Heron', 'Puma', 'Bison', 'Crane', 'Moose',
];

const AVATAR_EMOJIS = [
  '🐼', '🦊', '🦉', '🐯', '🐬', '🦅', '🐺', '🐻',
  '🦅', '🦦', '🦁', '🦅', '🐨', '🐱', '🐦‍⬛', '🦎',
  '🐧', '🐆', '🦡', '🦢', '🐆', '🦬', '🦩', '🫎',
];

function seededIndex(seed: string, max: number): number {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash * 31 + seed.charCodeAt(i)) | 0;
  }
  return Math.abs(hash) % max;
}

const USER_ID = 'alex';

const STATS = {
  challengesCompleted: getTotalChallengesCompleted(),
  completionRate: 87,
  totalDaysActive: getTotalDaysActive(),
  timesInTop5: getTimesInTop5(),
};

export default function ProfileScreen() {
  const bounceAnim = useRef(new Animated.Value(1)).current;
  const rotateAnim = useRef(new Animated.Value(0)).current;

  const { funName, avatarEmoji } = useMemo(() => {
    const adjIdx = seededIndex(USER_ID + 'adj', ADJECTIVES.length);
    const animalIdx = seededIndex(USER_ID + 'animal', ANIMALS.length);
    return {
      funName: `${ADJECTIVES[adjIdx]} ${ANIMALS[animalIdx]}`,
      avatarEmoji: AVATAR_EMOJIS[animalIdx],
    };
  }, []);

  useEffect(() => {
    const breathe = Animated.loop(
      Animated.sequence([
        Animated.timing(bounceAnim, {
          toValue: 1.08,
          duration: 1200,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(bounceAnim, {
          toValue: 1,
          duration: 1200,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ])
    );

    const wiggle = Animated.loop(
      Animated.sequence([
        Animated.timing(rotateAnim, {
          toValue: 1,
          duration: 2400,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(rotateAnim, {
          toValue: 0,
          duration: 2400,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ])
    );

    breathe.start();
    wiggle.start();

    return () => {
      breathe.stop();
      wiggle.stop();
    };
  }, [bounceAnim, rotateAnim]);

  const rotate = rotateAnim.interpolate({
    inputRange: [0, 0.25, 0.5, 0.75, 1],
    outputRange: ['-3deg', '0deg', '3deg', '0deg', '-3deg'],
  });

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.container}>
        {/* Settings button */}
        <Pressable style={styles.settingsButton} onPress={() => {}}>
          <View style={styles.gearIcon}>
            <View style={styles.gearCenter} />
            {[0, 45, 90, 135].map((deg) => (
              <View
                key={deg}
                style={[
                  styles.gearTooth,
                  { transform: [{ rotate: `${deg}deg` }] },
                ]}
              />
            ))}
          </View>
        </Pressable>

        {/* Avatar */}
        <Animated.View
          style={[
            styles.avatarContainer,
            {
              transform: [{ scale: bounceAnim }, { rotate }],
            },
          ]}
        >
          <Text style={styles.avatarEmoji}>{avatarEmoji}</Text>
        </Animated.View>

        {/* Fun name */}
        <Text style={styles.funName}>{funName}</Text>

        {/* Stats grid */}
        <View style={styles.statsGrid}>
          <View style={styles.statBox}>
            <Text style={Typography.statNumber}>{STATS.challengesCompleted}</Text>
            <Text style={Typography.statLabel}>Challenges{'\n'}Completed</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={Typography.statNumber}>{STATS.completionRate}%</Text>
            <Text style={Typography.statLabel}>Completion{'\n'}Rate</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={Typography.statNumber}>{STATS.totalDaysActive}</Text>
            <Text style={Typography.statLabel}>Total Days{'\n'}Active</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={Typography.statNumber}>{STATS.timesInTop5}</Text>
            <Text style={Typography.statLabel}>Times in{'\n'}Top 5</Text>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: Colors.background,
    alignItems: 'center',
  },
  settingsButton: {
    position: 'absolute',
    top: 12,
    left: 20,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.tipBackground,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
  },
  gearIcon: {
    width: 22,
    height: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  gearCenter: {
    width: 10,
    height: 10,
    borderRadius: 5,
    borderWidth: 2,
    borderColor: Colors.primaryText,
    backgroundColor: Colors.background,
    position: 'absolute',
    zIndex: 2,
  },
  gearTooth: {
    position: 'absolute',
    width: 4,
    height: 22,
    backgroundColor: Colors.primaryText,
    borderRadius: 2,
  },
  avatarContainer: {
    marginTop: 40,
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: Colors.tipBackground,
    borderWidth: 2,
    borderColor: Colors.primaryText,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarEmoji: {
    fontSize: 56,
  },
  funName: {
    marginTop: 16,
    fontSize: 22,
    fontWeight: '700',
    color: Colors.primaryText,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 36,
    gap: 16,
    justifyContent: 'center',
  },
  statBox: {
    width: '44%',
    borderWidth: 1,
    borderColor: Colors.divider,
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
  },
});
