import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Colors } from '@/constants/Colors';

export default function AuthScreen() {
  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <View style={styles.container}>
        <Pressable style={styles.backButton} onPress={() => router.back()}>
          <Text style={styles.backText}>← Back</Text>
        </Pressable>
        {/* Logo placeholder */}
        <View style={styles.logoContainer}>
          <View style={styles.logoPlaceholder}>
            <Text style={styles.logoIcon}>HP</Text>
          </View>
        </View>

        {/* App name */}
        <Text style={styles.appName}>Habit Pact</Text>

        {/* Description */}
        <Text style={styles.description}>
          Build better habits together through daily challenges and accountability.
        </Text>

        {/* Buttons */}
        <View style={styles.buttonArea}>
          <Pressable style={styles.createButton} onPress={() => {}}>
            <Text style={styles.createButtonText}>Create a Habit</Text>
          </Pressable>
          <Pressable style={styles.loginButton} onPress={() => {}}>
            <Text style={styles.loginButtonText}>Login</Text>
          </Pressable>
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
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
  },
  backButton: {
    position: 'absolute',
    top: 12,
    left: 20,
    zIndex: 10,
  },
  backText: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.primaryText,
  },
  logoContainer: {
    marginBottom: 24,
  },
  logoPlaceholder: {
    width: 100,
    height: 100,
    borderRadius: 24,
    borderWidth: 2,
    borderColor: Colors.primaryText,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.tipBackground,
  },
  logoIcon: {
    fontSize: 36,
    fontWeight: '800',
    color: Colors.primaryText,
  },
  appName: {
    fontSize: 32,
    fontWeight: '800',
    color: Colors.primaryText,
    marginBottom: 8,
  },
  description: {
    fontSize: 15,
    color: Colors.secondaryText,
    textAlign: 'center',
    lineHeight: 22,
  },
  buttonArea: {
    position: 'absolute',
    bottom: 40,
    left: 32,
    right: 32,
    gap: 12,
  },
  createButton: {
    backgroundColor: Colors.primaryText,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  createButtonText: {
    color: Colors.background,
    fontSize: 16,
    fontWeight: '700',
  },
  loginButton: {
    backgroundColor: Colors.background,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.primaryText,
  },
  loginButtonText: {
    color: Colors.primaryText,
    fontSize: 16,
    fontWeight: '700',
  },
});
