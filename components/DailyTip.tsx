import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '@/constants/Colors';
import { Typography } from '@/constants/Typography';

export default function DailyTip() {
  return (
    <View style={styles.container}>
      <Text style={Typography.h3}>Daily Tip</Text>
      <View style={styles.tipBox}>
        <Text style={styles.tipText}>
          Pause before key points. A 2-second pause creates emphasis and gives your audience time to absorb what you just said.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  tipBox: {
    marginTop: 10,
    backgroundColor: Colors.tipBackground,
    padding: 16,
    borderRadius: 8,
  },
  tipText: {
    fontSize: 14,
    color: Colors.primaryText,
    lineHeight: 20,
  },
});
