
import { router } from 'expo-router';
import {
    ActivityIndicator,
    Alert,
    Image,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useGameProgress } from '../hooks/useGameProgress';

import {
    getWeaponImageUri,
} from '../services/weaponService';

export default function ArsenalScreen() {
  const {
    game,
    status,
    totalAttack,
    experienceProgress,
    gainExperience,
    takeDamage,
    healHero,
    resetGame,
    saveProgress,
    loadProgress,
    downloadLegendaryWeapon,
    isSaving,
    isLoading,
    isDownloading,
    isBusy,
    hasSaveFile,
  } = useGameProgress();

  const { hero, weapon } = game;

  const localWeaponUri = getWeaponImageUri(weapon);

  const isLegendaryEquipped =
    weapon.id === 'dragonfire-blade';

  const statusColors = {
    idle: '#B8ADC8',
    success: '#68D391',
    error: '#FF7979',
    warning: '#E8BE65',
    loading: '#60C5FF',
  };

  const rarityColors = {
    common: '#B8ADC8',
    rare: '#60C5FF',
    epic: '#C084FC',
    legendary: '#E8BE65',
  };

  const handleBack = () => {
    if (isBusy) {
      return;
    }

    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  };

  const handleReset = () => {
    Alert.alert(
      'Reset Hero',
      'Restore default statistics? Saved progress and downloaded weapons will not be deleted.',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Reset',
          style: 'destructive',
          onPress: resetGame,
        },
      ]
    );
  };

  const handleLoad = () => {
    Alert.alert(
      'Load Game',
      'Load saved progress? Unsaved changes may be lost.',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Load',
          onPress: () => {
            void loadProgress();
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Navigation */}

        <View style={styles.header}>
          <Pressable
            onPress={handleBack}
            style={styles.backButton}
            disabled={isBusy}
          >
            <Text style={styles.backText}>‹ Back</Text>
          </Pressable>

          <Text style={styles.chapter}>CHAPTER III</Text>
        </View>

        <Text style={styles.title}>
          HERO'S ARSENAL
        </Text>

        <Text style={styles.subtitle}>
          Manage your hero and equipment
        </Text>

        {/* Hero statistics */}

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>
            HERO STATISTICS
          </Text>

          <View style={styles.heroRow}>
            <View style={styles.avatar}>
              <Text style={styles.avatarIcon}>🛡️</Text>
            </View>

            <View style={styles.heroInformation}>
              <Text style={styles.heroName}>
                {hero.name}
              </Text>

              <Text style={styles.heroClass}>
                Level {hero.level} · {hero.heroClass}
              </Text>

              <View style={styles.progressTrack}>
                <View
                  style={[
                    styles.progressFill,
                    {
                      width: `${experienceProgress * 100}%`,
                    },
                  ]}
                />
              </View>

              <Text style={styles.experienceText}>
                {hero.experience} /{' '}
                {hero.experienceToNextLevel} XP
              </Text>
            </View>
          </View>

          <View style={styles.statsRow}>
            <View style={styles.statBox}>
              <Text style={styles.statLabel}>Health</Text>

              <Text
                style={[styles.statValue, styles.health]}
              >
                {hero.health}
              </Text>

              <Text style={styles.statDetail}>
                Max: {hero.maxHealth}
              </Text>
            </View>

            <View style={styles.statBox}>
              <Text style={styles.statLabel}>Attack</Text>

              <Text
                style={[styles.statValue, styles.attack]}
              >
                {totalAttack}
              </Text>

              <Text style={styles.statDetail}>
                {hero.baseAttack} + {weapon.attackBonus}
              </Text>
            </View>

            <View style={styles.statBox}>
              <Text style={styles.statLabel}>Defense</Text>

              <Text
                style={[styles.statValue, styles.defense]}
              >
                {hero.defense}
              </Text>

              <Text style={styles.statDetail}>
                Base defense
              </Text>
            </View>
          </View>
        </View>

        {/* Equipped weapon */}

        <View
          style={[
            styles.card,
            isLegendaryEquipped && styles.legendaryCard,
          ]}
        >
          <Text style={styles.sectionTitle}>
            EQUIPPED WEAPON
          </Text>

          <View style={styles.weaponRow}>
            <View
              style={[
                styles.weaponImage,
                isLegendaryEquipped &&
                  styles.legendaryImage,
              ]}
            >
              {weapon.downloaded ? (
                localWeaponUri ? (
                  <Image
                    source={{ uri: localWeaponUri }}
                    style={styles.weaponPicture}
                    resizeMode="contain"
                  />
                ) : (
                  <Text style={styles.weaponIcon}>⚔️</Text>
                )
              ) : (
                <Image
                  source={require('../../assets/weapons/iron-sword.png')}
                  style={styles.weaponPicture}
                  resizeMode="contain"
                />
              )}
            </View>

            <View style={styles.weaponInformation}>
              <Text
                style={[
                  styles.weaponName,
                  isLegendaryEquipped &&
                    styles.legendaryName,
                ]}
              >
                {weapon.name}
              </Text>

              <Text
                style={[
                  styles.rarity,
                  {
                    color: rarityColors[weapon.rarity],
                  },
                ]}
              >
                {weapon.rarity.charAt(0).toUpperCase() +
                  weapon.rarity.slice(1)}{' '}
                Weapon
              </Text>

              <Text style={styles.weaponBonus}>
                +{weapon.attackBonus} Attack
              </Text>

              <Text style={styles.weaponBonus}>
                +{weapon.criticalChance}% Critical Chance
              </Text>

              <Text style={styles.sourceText}>
                Source:{' '}
                {weapon.downloaded
                  ? 'Downloaded local resource'
                  : 'Bundled local resource'}
              </Text>

              {weapon.downloaded && !localWeaponUri && (
                <Text style={styles.imageWarning}>
                  Local image missing. Download again.
                </Text>
              )}
            </View>
          </View>
        </View>

        {/* Training grounds */}

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>
            TRAINING GROUNDS
          </Text>

          <Text style={styles.description}>
            Train your hero and prepare for future battles.
          </Text>

          <View style={styles.buttonRow}>
            <Pressable
              style={({ pressed }) => [
                styles.actionButton,
                (pressed || isBusy) && styles.pressed,
              ]}
              onPress={() => gainExperience(100)}
              disabled={isBusy}
            >
              <Text style={styles.actionIcon}>⚔️</Text>
              <Text style={styles.actionTitle}>TRAIN</Text>
              <Text style={styles.actionDetail}>+100 XP</Text>
            </Pressable>

            <Pressable
              style={({ pressed }) => [
                styles.actionButton,
                (pressed || isBusy) && styles.pressed,
              ]}
              onPress={() => takeDamage(20)}
              disabled={isBusy}
            >
              <Text style={styles.actionIcon}>💥</Text>
              <Text style={styles.actionTitle}>BATTLE</Text>
              <Text style={styles.actionDetail}>-20 HP</Text>
            </Pressable>
          </View>

          <View style={styles.secondButtonRow}>
            <Pressable
              style={({ pressed }) => [
                styles.actionButton,
                (pressed || isBusy) && styles.pressed,
              ]}
              onPress={healHero}
              disabled={isBusy}
            >
              <Text style={styles.actionIcon}>❤️</Text>
              <Text style={styles.actionTitle}>REST</Text>
              <Text style={styles.actionDetail}>
                Restore health
              </Text>
            </Pressable>

            <Pressable
              style={({ pressed }) => [
                styles.actionButton,
                (pressed || isBusy) && styles.pressed,
              ]}
              onPress={handleReset}
              disabled={isBusy}
            >
              <Text style={styles.actionIcon}>🔄</Text>
              <Text style={styles.actionTitle}>
                RESET HERO
              </Text>
              <Text style={styles.actionDetail}>
                Default stats
              </Text>
            </Pressable>
          </View>
        </View>

        {/* Downloadable weapon */}

        <View style={[styles.card, styles.premiumCard]}>
          <Text style={styles.sectionTitle}>
            LEGENDARY WEAPON
          </Text>

          <Text style={styles.premiumName}>
            Dragonfire Blade
          </Text>

          <Text style={styles.description}>
            Discover a legendary weapon containing
            ancient magical power.
          </Text>

          <Text style={styles.weaponBonus}>
            +35 Attack · +15% Critical Chance
          </Text>

          {isLegendaryEquipped && (
            <View style={styles.equippedBadge}>
              <Text style={styles.equippedBadgeText}>
                ✓ LEGENDARY WEAPON EQUIPPED
              </Text>
            </View>
          )}

          <Pressable
            style={({ pressed }) => [
              styles.downloadButton,
              (pressed || isBusy) && styles.pressed,
            ]}
            disabled={isBusy}
            onPress={downloadLegendaryWeapon}
          >
            {isDownloading ? (
              <ActivityIndicator color="#17141F" />
            ) : (
              <Text style={styles.downloadButtonText}>
                {isLegendaryEquipped
                  ? '↻ LOAD WEAPON AGAIN'
                  : '↓ DOWNLOAD WEAPON'}
              </Text>
            )}
          </Pressable>

          <Text style={styles.downloadNote}>
            Download once. Available offline afterwards.
          </Text>
        </View>

        {/* Save and load menu */}

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>
            GAME PROGRESS
          </Text>

          <View style={styles.buttonRow}>
            <Pressable
              style={({ pressed }) => [
                styles.menuButton,
                styles.saveButton,
                (pressed || isBusy) && styles.pressed,
              ]}
              onPress={saveProgress}
              disabled={isBusy}
            >
              {isSaving ? (
                <ActivityIndicator
                  color="#68D391"
                  style={styles.menuIcon}
                />
              ) : (
                <Text style={styles.menuIcon}>💾</Text>
              )}

              <Text style={styles.saveButtonText}>
                {isSaving ? 'SAVING...' : 'SAVE GAME'}
              </Text>
            </Pressable>

            <Pressable
              style={({ pressed }) => [
                styles.menuButton,
                styles.loadButton,
                (pressed || isBusy) && styles.pressed,
              ]}
              disabled={isBusy}
              onPress={handleLoad}
            >
              {isLoading ? (
                <ActivityIndicator
                  color="#60C5FF"
                  style={styles.menuIcon}
                />
              ) : (
                <Text style={styles.menuIcon}>📂</Text>
              )}

              <Text style={styles.loadButtonText}>
                {isLoading ? 'LOADING...' : 'LOAD GAME'}
              </Text>
            </Pressable>
          </View>

          <Text style={styles.lastSavedText}>
            Last saved:{' '}
            {game.lastSaved
              ? new Date(game.lastSaved).toLocaleString()
              : 'Never'}
          </Text>

          <Text
            style={[
              styles.lastSavedText,
              {
                color: hasSaveFile
                  ? '#68D391'
                  : '#E8BE65',
              },
            ]}
          >
            {hasSaveFile
              ? '✓ Local save file available'
              : 'No save file found'}
          </Text>
        </View>

        {/* Operation status */}

        <View
          style={[
            styles.statusCard,
            {
              borderColor: statusColors[status.type],
            },
          ]}
        >
          <Text style={styles.sectionTitle}>
            OPERATION STATUS
          </Text>

          <Text
            style={[
              styles.statusText,
              {
                color: statusColors[status.type],
              },
            ]}
          >
            {status.message}
          </Text>
        </View>

        <Text style={styles.footer}>
          Preserve your progress. Prepare for battle.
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
    padding: 20,
    paddingBottom: 32,
    width: '100%',
    maxWidth: 600,
    alignSelf: 'center',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 22,
  },
  backButton: {
    backgroundColor: '#282333',
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 10,
  },
  backText: {
    color: '#E8BE65',
    fontSize: 16,
    fontWeight: '600',
  },
  chapter: {
    color: '#E8BE65',
    fontSize: 12,
    fontWeight: 'bold',
    letterSpacing: 2,
  },
  title: {
    color: '#E8BE65',
    fontSize: 29,
    fontWeight: '900',
    textAlign: 'center',
    letterSpacing: 1,
  },
  subtitle: {
    color: '#B8ADC8',
    fontSize: 14,
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 24,
  },
  card: {
    backgroundColor: '#282333',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#403546',
    padding: 18,
    marginBottom: 16,
  },
  sectionTitle: {
    color: '#E8BE65',
    fontSize: 12,
    fontWeight: 'bold',
    letterSpacing: 1.5,
    marginBottom: 16,
  },
  heroRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  avatar: {
    width: 76,
    height: 76,
    borderRadius: 14,
    backgroundColor: '#403546',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#655873',
  },
  avatarIcon: {
    fontSize: 42,
  },
  heroInformation: {
    flex: 1,
  },
  heroName: {
    color: '#F1EAF8',
    fontSize: 19,
    fontWeight: 'bold',
  },
  heroClass: {
    color: '#B8ADC8',
    fontSize: 13,
    marginTop: 4,
  },
  progressTrack: {
    height: 7,
    borderRadius: 5,
    backgroundColor: '#403546',
    marginTop: 12,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#E8BE65',
    borderRadius: 5,
  },
  experienceText: {
    color: '#B8ADC8',
    fontSize: 11,
    marginTop: 5,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 20,
  },
  statBox: {
    flex: 1,
    backgroundColor: '#17141F',
    borderRadius: 10,
    alignItems: 'center',
    paddingVertical: 13,
  },
  statLabel: {
    color: '#B8ADC8',
    fontSize: 12,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 5,
  },
  statDetail: {
    color: '#857991',
    fontSize: 10,
    marginTop: 4,
  },
  health: {
    color: '#68D391',
  },
  attack: {
    color: '#FF7979',
  },
  defense: {
    color: '#60C5FF',
  },
  weaponRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  weaponImage: {
    width: 110,
    height: 120,
    borderRadius: 12,
    backgroundColor: '#17141F',
    borderWidth: 1,
    borderColor: '#655873',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  weaponPicture: {
    width: '100%',
    height: '100%',
  },
  weaponIcon: {
    fontSize: 60,
  },
  weaponInformation: {
    flex: 1,
  },
  weaponName: {
    color: '#F1EAF8',
    fontSize: 20,
    fontWeight: 'bold',
  },
  rarity: {
    color: '#B8ADC8',
    fontSize: 13,
    marginTop: 4,
    marginBottom: 8,
  },
  weaponBonus: {
    color: '#68D391',
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 4,
  },
  sourceText: {
    color: '#857991',
    fontSize: 11,
    marginTop: 6,
  },
  imageWarning: {
    color: '#FF7979',
    fontSize: 11,
    marginTop: 6,
  },
  legendaryCard: {
    borderColor: '#9B7435',
  },
  legendaryImage: {
    borderColor: '#E8BE65',
    backgroundColor: '#30283D',
  },
  legendaryName: {
    color: '#E8BE65',
  },
  actionButton: {
    flex: 1,
    backgroundColor: '#403546',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#655873',
    paddingVertical: 16,
    alignItems: 'center',
  },
  actionIcon: {
    fontSize: 27,
    marginBottom: 8,
  },
  actionTitle: {
    color: '#E8BE65',
    fontSize: 13,
    fontWeight: 'bold',
  },
  actionDetail: {
    color: '#B8ADC8',
    fontSize: 11,
    marginTop: 5,
  },
  secondButtonRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 12,
  },
  premiumCard: {
    borderColor: '#9B7435',
    backgroundColor: '#30283D',
  },
  premiumName: {
    color: '#E8BE65',
    fontSize: 23,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  description: {
    color: '#C4B9D2',
    fontSize: 14,
    lineHeight: 22,
    marginBottom: 12,
  },
  downloadButton: {
    backgroundColor: '#E8BE65',
    borderRadius: 10,
    paddingVertical: 15,
    alignItems: 'center',
    marginTop: 14,
    minHeight: 48,
    justifyContent: 'center',
  },
  downloadButtonText: {
    color: '#17141F',
    fontSize: 14,
    fontWeight: '900',
    letterSpacing: 1,
  },
  downloadNote: {
    color: '#B8ADC8',
    fontSize: 11,
    textAlign: 'center',
    marginTop: 10,
  },
  equippedBadge: {
    backgroundColor: '#284536',
    borderColor: '#3D7654',
    borderWidth: 1,
    borderRadius: 8,
    padding: 10,
    marginTop: 12,
    alignItems: 'center',
  },
  equippedBadgeText: {
    color: '#68D391',
    fontSize: 11,
    fontWeight: 'bold',
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
  },
  menuButton: {
    flex: 1,
    paddingVertical: 18,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
  },
  saveButton: {
    backgroundColor: '#284536',
    borderColor: '#3D7654',
  },
  loadButton: {
    backgroundColor: '#29374C',
    borderColor: '#42628C',
  },
  menuIcon: {
    fontSize: 25,
    marginBottom: 8,
  },
  saveButtonText: {
    color: '#68D391',
    fontSize: 13,
    fontWeight: 'bold',
  },
  loadButtonText: {
    color: '#60C5FF',
    fontSize: 13,
    fontWeight: 'bold',
  },
  lastSavedText: {
    color: '#857991',
    fontSize: 12,
    textAlign: 'center',
    marginTop: 16,
  },
  statusCard: {
    backgroundColor: '#282333',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
  },
  statusText: {
    fontSize: 14,
    lineHeight: 21,
  },
  pressed: {
    opacity: 0.7,
  },
  footer: {
    color: '#857991',
    fontSize: 12,
    fontStyle: 'italic',
    textAlign: 'center',
    marginTop: 24,
  },
});
