
import { router } from 'expo-router';

import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import {
  SafeAreaView,
} from 'react-native-safe-area-context';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.chapter}>
          CHAPTER III
        </Text>

        <Text style={styles.title}>
          THE HERO'S ARSENAL
        </Text>

        <Text style={styles.subtitle}>
          A New Chapter Begins
        </Text>

        <View style={styles.emblem}>
          <Text style={styles.emblemIcon}>
            ⚔️
          </Text>
        </View>

        <View style={styles.storyCard}>
          <Text style={styles.storyTitle}>
            Beyond the Ancient Chamber
          </Text>

          <Text style={styles.storyText}>
            Having unlocked the ancient chamber,
            you discover a hidden arsenal containing
            powerful weapons and forgotten treasures.
          </Text>

          <Text style={styles.storyText}>
            Manage your hero, strengthen your equipment
            and preserve your progress before continuing
            your journey.
          </Text>
        </View>

        <Pressable
          style={({ pressed }) => [
            styles.enterButton,
            pressed && styles.pressed,
          ]}
          onPress={() => router.push('/arsenal')}
        >
          <Text style={styles.enterButtonText}>
            ENTER ARSENAL
          </Text>
        </Pressable>

        <Text style={styles.footer}>
          Your adventure continues...
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#17141F',
  },
  content: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    width: '100%',
    maxWidth: 500,
    alignSelf: 'center',
  },
  chapter: {
    color: '#E8BE65',
    fontSize: 13,
    fontWeight: 'bold',
    letterSpacing: 4,
    marginBottom: 14,
  },
  title: {
    color: '#E8BE65',
    fontSize: 32,
    fontWeight: '900',
    textAlign: 'center',
    letterSpacing: 1,
  },
  subtitle: {
    color: '#B8ADC8',
    fontSize: 16,
    marginTop: 10,
  },
  emblem: {
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: '#282333',
    borderWidth: 2,
    borderColor: '#655873',
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 30,
  },
  emblemIcon: {
    fontSize: 70,
  },
  storyCard: {
    backgroundColor: '#282333',
    borderColor: '#655873',
    borderWidth: 1,
    borderRadius: 16,
    padding: 22,
    width: '100%',
  },
  storyTitle: {
    color: '#E8BE65',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 16,
  },
  storyText: {
    color: '#C4B9D2',
    fontSize: 14,
    lineHeight: 24,
    marginBottom: 12,
    textAlign: 'center',
  },
  enterButton: {
    backgroundColor: '#E8BE65',
    width: '100%',
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 24,
  },
  enterButtonText: {
    color: '#17141F',
    fontSize: 15,
    fontWeight: '900',
    letterSpacing: 2,
  },
  pressed: {
    opacity: 0.7,
  },
  footer: {
    color: '#857991',
    fontSize: 13,
    fontStyle: 'italic',
    marginTop: 24,
  },
});
