import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Typography } from '@/constants/Typography';

interface GreetingHeaderProps {
  name: string;
}

export default function GreetingHeader({ name }: GreetingHeaderProps) {
  return (
    <View style={styles.container}>
      <Text style={Typography.h1}>Hi, {name}</Text>
      <Text style={styles.subtitle}>Your challenges are waiting for you</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 24,
  },
  subtitle: {
    fontSize: 16,
    fontWeight: '400',
    color: '#666666',
    marginTop: 4,
  },
});
