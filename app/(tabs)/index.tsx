import { Image } from 'expo-image';
import { StyleSheet, ScrollView, View, Dimensions } from 'react-native';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? 'dark'];

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.heroContainer}>
        <Image
          source={require('@/assets/images/hero.jpg')}
          style={styles.heroImage}
          contentFit="cover"
        />
        <View style={styles.heroOverlay}>
          <Animated.View entering={FadeInUp.delay(300)}>
            <ThemedText style={styles.heroTitle}>BLACK DIALECT</ThemedText>
            <ThemedText style={styles.heroSubtitle}>STUDIO</ThemedText>
          </Animated.View>
        </View>
      </View>

      <ThemedView style={styles.content}>
        <Animated.View entering={FadeInDown.delay(500)} style={styles.section}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>The Soul of Language</ThemedText>
          <ThemedText style={styles.description}>
            Black Dialect is more than just words; it is a rhythmic, historical, and deeply cultural expression of identity. From the streets of Brooklyn to the vibrance of Lagos, our languages carry the weight of history and the spark of creativity.
          </ThemedText>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(700)} style={styles.card}>
          <ThemedText style={styles.cardTitle}>Why it matters</ThemedText>
          <ThemedText style={styles.cardText}>
            Language is the vessel of culture. By exploring these dialects, we celebrate the resilience and innovation of the African Diaspora.
          </ThemedText>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(900)} style={styles.exploreSection}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>Explore & Create</ThemedText>
          <ThemedText style={styles.description}>
            Dive into our Library to learn about different dialects, or head to the Studio to remix your own expressions.
          </ThemedText>
        </Animated.View>
      </ThemedView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  heroContainer: {
    height: 450,
    width: width,
    position: 'relative',
  },
  heroImage: {
    flex: 1,
    width: '100%',
  },
  heroOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingTop: 100,
  },
  heroTitle: {
    fontSize: 56,
    fontWeight: '900',
    color: '#D4AF37',
    letterSpacing: -2,
    lineHeight: 56,
  },
  heroSubtitle: {
    fontSize: 48,
    fontWeight: '300',
    color: '#FFF',
    letterSpacing: 8,
    marginTop: -5,
  },
  content: {
    padding: 24,
    marginTop: -40,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    paddingBottom: 100,
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#D4AF37',
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    opacity: 0.8,
  },
  card: {
    backgroundColor: '#111',
    padding: 24,
    borderRadius: 24,
    marginBottom: 32,
    borderWidth: 1,
    borderColor: '#222',
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFF',
    marginBottom: 8,
  },
  cardText: {
    fontSize: 14,
    lineHeight: 20,
    opacity: 0.6,
  },
  exploreSection: {
    marginBottom: 32,
  }
});
