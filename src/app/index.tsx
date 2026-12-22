import { router } from 'expo-router';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.chapter}>CHAPTER III</Text>

        <Text style={styles.title}>
          THE HERO'S ARSENAL
        </Text>

        <Text style={styles.subtitle}>
          A New Chapter Begins
        </Text>

        <View style={styles.emblem}>
          <Text style={styles.emblemIcon}>⚔️</Text>
        </View>

        <View style={styles.storyCard}>
          <Text style={styles.storyTitle}>
            Beyond the Ancient Chamber
          </Text>

          <Text style={styles.storyText}>
            Having unlocked the ancient chamber, you
            discover a hidden arsenal containing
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
    padding: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chapter: {
    color: '#E8BE65',
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 4,
    marginBottom: 14,
  },
  title: {
    color: '#E8BE65',
    fontSize: 32,
    fontWeight: '900',
    textAlign: 'center',
    letterSpacing: 2,
  },
  subtitle: {
    color: '#B8ADC8',
    fontSize: 16,
    marginTop: 10,
    textAlign: 'center',
  },
  emblem: {
    width: 170,
    height: 170,
    borderRadius: 85,
    backgroundColor: '#282333',
    borderWidth: 2,
    borderColor: '#655873',
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 36,
  },
  emblemIcon: {
    fontSize: 85,
  },
  storyCard: {
    width: '100%',
    maxWidth: 500,
    backgroundColor: '#282333',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#403546',
    padding: 22,
  },
  storyTitle: {
    color: '#E8BE65',
    fontSize: 19,
    fontWeight: 'bold',
    marginBottom: 14,
    textAlign: 'center',
  },
  storyText: {
    color: '#C4B9D2',
    fontSize: 15,
    lineHeight: 24,
    textAlign: 'center',
    marginBottom: 12,
  },
  enterButton: {
    width: '100%',
    maxWidth: 500,
    backgroundColor: '#E8BE65',
    paddingVertical: 18,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 26,
  },
  enterButtonText: {
    color: '#17141F',
    fontSize: 16,
    fontWeight: '900',
    letterSpacing: 1.5,
  },
  pressed: {
    opacity: 0.75,
  },
  footer: {
    color: '#857991',
    fontSize: 13,
    fontStyle: 'italic',
    marginTop: 24,
  },
});