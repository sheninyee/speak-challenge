import React from 'react';
import { View, Text, ScrollView, StyleSheet, Pressable } from 'react-native';
import { Colors } from '@/constants/Colors';
import { Typography } from '@/constants/Typography';

const CATEGORIES = [
  'Impromptu',
  'Persuasion',
  'Storytelling',
  'Debate',
  'Pitch',
  'Motivation',
  'Interview',
];

export default function CategoryPills() {
  return (
    <View style={styles.container}>
      <Text style={[Typography.h3, { paddingHorizontal: 20 }]}>Categories</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {CATEGORIES.map((cat) => (
          <Pressable key={cat} style={styles.pill}>
            <Text style={styles.pillText}>{cat}</Text>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 16,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 12,
    gap: 10,
  },
  pill: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: Colors.primaryText,
    borderRadius: 20,
    backgroundColor: Colors.background,
  },
  pillText: {
    fontSize: 14,
    color: Colors.primaryText,
    fontWeight: '500',
  },
});
