import type {
    GameProgress,
    Hero,
    Weapon,
} from '../types/game';

export const SAVE_VERSION = 1;

export const DEFAULT_HERO: Hero = {
  name: 'Ancient Guardian',
  heroClass: 'Warrior',
  level: 5,
  experience: 600,
  experienceToNextLevel: 1000,
  health: 100,
  maxHealth: 100,
  baseAttack: 15,
  defense: 15,
};

export const DEFAULT_WEAPON: Weapon = {
  id: 'iron-sword',
  name: 'Iron Sword',
  rarity: 'common',
  attackBonus: 10,
  criticalChance: 5,
  imageFile: null,
  downloaded: false,
};

export function createDefaultGame(): GameProgress {
  return {
    version: SAVE_VERSION,
    hero: { ...DEFAULT_HERO },
    weapon: { ...DEFAULT_WEAPON },
    currentScreen: 'arsenal',
    lastSaved: null,
  };
}