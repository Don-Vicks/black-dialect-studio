import React from 'react';
import { StyleSheet, ScrollView, View, TouchableOpacity, Dimensions } from 'react-native';
import Animated, { FadeInRight } from 'react-native-reanimated';
import { BlurView } from 'expo-blur';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { DIALECTS } from '@/constants/dialects';

const { width } = Dimensions.get('window');

export default function LibraryScreen() {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? 'dark'];

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.header}>
        <ThemedText type="title" style={styles.title}>Dialect Library</ThemedText>
        <ThemedText style={styles.subtitle}>A curated collection of global Black expressions.</ThemedText>
      </View>

      <View style={styles.list}>
        {DIALECTS.map((dialect, index) => (
          <Animated.View 
            key={dialect.id} 
            entering={FadeInRight.delay(200 * index)}
            style={styles.cardWrapper}
          >
            <TouchableOpacity activeOpacity={0.9}>
              <BlurView intensity={10} tint="dark" style={styles.card}>
                <ThemedView style={[styles.accentBar, { backgroundColor: theme.tint }]} />
                <View style={styles.cardContent}>
                  <ThemedText style={styles.region}>{dialect.region}</ThemedText>
                  <ThemedText style={styles.dialectName}>{dialect.name}</ThemedText>
                  <ThemedText style={styles.description}>{dialect.description}</ThemedText>
                  
                  <View style={styles.exampleContainer}>
                    <ThemedText style={styles.exampleLabel}>Sample:</ThemedText>
                    <ThemedText style={styles.exampleText}>"{dialect.examples[0].dialect}"</ThemedText>
                  </View>
                </View>
              </BlurView>
            </TouchableOpacity>
          </Animated.View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingTop: 80,
    paddingHorizontal: 24,
    paddingBottom: 24,
  },
  title: {
    fontSize: 36,
    fontWeight: '900',
    color: '#D4AF37',
  },
  subtitle: {
    fontSize: 16,
    opacity: 0.6,
    marginTop: 4,
  },
  list: {
    padding: 20,
    gap: 20,
    paddingBottom: 100,
  },
  cardWrapper: {
    width: '100%',
  },
  card: {
    borderRadius: 24,
    overflow: 'hidden',
    backgroundColor: 'rgba(255,255,255,0.03)',
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.1)',
    flexDirection: 'row',
  },
  accentBar: {
    width: 6,
    height: '100%',
  },
  cardContent: {
    padding: 24,
    flex: 1,
  },
  region: {
    fontSize: 12,
    textTransform: 'uppercase',
    letterSpacing: 2,
    color: '#D4AF37',
    marginBottom: 4,
  },
  dialectName: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  description: {
    fontSize: 14,
    lineHeight: 20,
    opacity: 0.7,
    marginBottom: 20,
  },
  exampleContainer: {
    backgroundColor: 'rgba(0,0,0,0.3)',
    padding: 16,
    borderRadius: 16,
  },
  exampleLabel: {
    fontSize: 10,
    textTransform: 'uppercase',
    opacity: 0.4,
    marginBottom: 4,
  },
  exampleText: {
    fontSize: 16,
    fontStyle: 'italic',
    fontWeight: '500',
  },
});
