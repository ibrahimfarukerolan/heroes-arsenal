import { SAVE_VERSION } from '../data/defaultGame';
import type { GameProgress } from '../types/game';

function isObject(
  value: unknown
): value is Record<string, unknown> {
  return (
    typeof value === 'object' &&
    value !== null &&
    !Array.isArray(value)
  );
}

function isValidNumber(
  value: unknown,
  minimum = 0
): value is number {
  return (
    typeof value === 'number' &&
    Number.isFinite(value) &&
    value >= minimum
  );
}

function isValidString(
  value: unknown
): value is string {
  return (
    typeof value === 'string' &&
    value.trim().length > 0
  );
}

export function isValidGameProgress(
  data: unknown
): data is GameProgress {
  if (!isObject(data)) {
    return false;
  }

  if (data.version !== SAVE_VERSION) {
    return false;
  }

  if (!isObject(data.hero) || !isObject(data.weapon)) {
    return false;
  }

  const hero = data.hero;
  const weapon = data.weapon;

  const validHero =
    isValidString(hero.name) &&
    ['Warrior', 'Mage', 'Ranger'].includes(
      String(hero.heroClass)
    ) &&
    isValidNumber(hero.level, 1) &&
    Number.isInteger(hero.level) &&
    isValidNumber(hero.experience) &&
    isValidNumber(hero.experienceToNextLevel, 1) &&
    hero.experience < hero.experienceToNextLevel &&
    isValidNumber(hero.health) &&
    isValidNumber(hero.maxHealth, 1) &&
    hero.health <= hero.maxHealth &&
    isValidNumber(hero.baseAttack) &&
    isValidNumber(hero.defense);

  const validWeapon =
    isValidString(weapon.id) &&
    isValidString(weapon.name) &&
    ['common', 'rare', 'epic', 'legendary'].includes(
      String(weapon.rarity)
    ) &&
    isValidNumber(weapon.attackBonus) &&
    isValidNumber(weapon.criticalChance) &&
    weapon.criticalChance <= 100 &&
    typeof weapon.downloaded === 'boolean' &&
    (
      weapon.imageFile === null ||
      (
        typeof weapon.imageFile === 'string' &&
        /^[a-zA-Z0-9_-]+\.(png|jpg|jpeg|webp)$/.test(
          weapon.imageFile
        )
      )
    ) &&
    (
      !weapon.downloaded ||
      typeof weapon.imageFile === 'string'
    );

  const validScreen =
    data.currentScreen === 'home' ||
    data.currentScreen === 'arsenal';

  const validTimestamp =
    data.lastSaved === null ||
    (
      typeof data.lastSaved === 'string' &&
      !Number.isNaN(Date.parse(data.lastSaved))
    );

  return (
    validHero &&
    validWeapon &&
    validScreen &&
    validTimestamp
  );
}