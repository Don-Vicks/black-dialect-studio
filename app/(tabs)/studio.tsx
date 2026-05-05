import React, { useState } from 'react';
import { StyleSheet, TextInput, TouchableOpacity, ScrollView, View } from 'react-native';
import Animated, { FadeInUp, Layout } from 'react-native-reanimated';
import { BlurView } from 'expo-blur';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { DIALECTS } from '@/constants/dialects';

export default function StudioScreen() {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? 'dark'];
  const [input, setInput] = useState('');
  const [selectedDialect, setSelectedDialect] = useState(DIALECTS[0]);
  const [remixResult, setRemixResult] = useState<string | null>(null);

  const handleRemix = () => {
    if (!input.trim()) return;
    
    // Simple mock logic for remixing
    // In a real app, this might call an AI or a complex mapping
    const example = selectedDialect.examples.find(e => 
      input.toLowerCase().includes(e.standard.toLowerCase())
    );
    
    if (example) {
      setRemixResult(example.dialect);
    } else {
      // Fallback: just add some flavor
      const flavors: Record<string, string> = {
        'aave': ' (straight up)',
        'patois': ' (zeen)',
        'pidgin': ' (no cap)',
        'mbege': ' (sasa)',
      };
      setRemixResult(input + (flavors[selectedDialect.id] || '...'));
    }
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.background }]}>
      <Animated.View entering={FadeInUp.delay(200)} style={styles.header}>
        <ThemedText type="title" style={styles.title}>The Studio</ThemedText>
        <ThemedText style={styles.subtitle}>Remix your expression into cultural dialects.</ThemedText>
      </Animated.View>

      <View style={styles.content}>
        <ThemedView style={styles.inputContainer}>
          <TextInput
            style={[styles.input, { color: theme.text, borderColor: theme.tint }]}
            placeholder="Type something in Standard English..."
            placeholderTextColor="#666"
            value={input}
            onChangeText={setInput}
            multiline
          />
        </ThemedView>

        <ThemedText style={styles.label}>Select Dialect</ThemedText>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.dialectScroll}>
          {DIALECTS.map((dialect) => (
            <TouchableOpacity
              key={dialect.id}
              onPress={() => setSelectedDialect(dialect)}
              style={[
                styles.dialectChip,
                { 
                  borderColor: selectedDialect.id === dialect.id ? theme.tint : '#333',
                  backgroundColor: selectedDialect.id === dialect.id ? theme.tint + '20' : 'transparent'
                }
              ]}
            >
              <ThemedText style={{ color: selectedDialect.id === dialect.id ? theme.tint : '#888' }}>
                {dialect.name}
              </ThemedText>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <TouchableOpacity style={[styles.button, { backgroundColor: theme.tint }]} onPress={handleRemix}>
          <ThemedText style={styles.buttonText}>REMIX</ThemedText>
        </TouchableOpacity>

        {remixResult && (
          <Animated.View layout={Layout.springify()} entering={FadeInUp} style={styles.resultContainer}>
            <BlurView intensity={20} tint="dark" style={styles.blurCard}>
              <ThemedText style={styles.resultLabel}>Remixed Version:</ThemedText>
              <ThemedText style={styles.resultText}>{remixResult}</ThemedText>
              <ThemedText style={styles.dialectNote}>Style: {selectedDialect.name}</ThemedText>
            </BlurView>
          </Animated.View>
        )}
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
    fontSize: 42,
    fontWeight: '900',
    letterSpacing: -1,
  },
  subtitle: {
    fontSize: 18,
    opacity: 0.7,
    marginTop: 8,
  },
  content: {
    paddingHorizontal: 24,
    paddingBottom: 100,
  },
  inputContainer: {
    marginBottom: 24,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: '#111',
    padding: 16,
    borderWidth: 1,
    borderColor: '#222',
  },
  input: {
    fontSize: 18,
    minHeight: 100,
    textAlignVertical: 'top',
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 12,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  dialectScroll: {
    flexDirection: 'row',
    marginBottom: 32,
  },
  dialectChip: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 25,
    borderWidth: 1,
    marginRight: 12,
  },
  button: {
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  buttonText: {
    color: '#000',
    fontSize: 18,
    fontWeight: '900',
    letterSpacing: 2,
  },
  resultContainer: {
    marginTop: 40,
    borderRadius: 24,
    overflow: 'hidden',
  },
  blurCard: {
    padding: 32,
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.3)',
  },
  resultLabel: {
    fontSize: 14,
    color: '#D4AF37',
    marginBottom: 12,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  resultText: {
    fontSize: 32,
    fontWeight: 'bold',
    lineHeight: 40,
  },
  dialectNote: {
    fontSize: 14,
    opacity: 0.5,
    marginTop: 20,
    fontStyle: 'italic',
  },
});
