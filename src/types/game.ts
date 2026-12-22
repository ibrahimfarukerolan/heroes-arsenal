export type HeroClass = 'Warrior' | 'Mage' | 'Ranger';

export type WeaponRarity =
  | 'common'
  | 'rare'
  | 'epic'
  | 'legendary';

export type GameScreen = 'home' | 'arsenal';

export interface Hero {
  name: string;
  heroClass: HeroClass;
  level: number;
  experience: number;
  experienceToNextLevel: number;
  health: number;
  maxHealth: number;
  baseAttack: number;
  defense: number;
}

export interface Weapon {
  id: string;
  name: string;
  rarity: WeaponRarity;
  attackBonus: number;
  criticalChance: number;
  imageFile: string | null;
  downloaded: boolean;
}

export interface GameProgress {
  version: number;
  hero: Hero;
  weapon: Weapon;
  currentScreen: GameScreen;
  lastSaved: string | null;
}

export type OperationStatusType =
  | 'idle'
  | 'success'
  | 'error'
  | 'warning'
  | 'loading';

export interface OperationStatus {
  type: OperationStatusType;
  message: string;
}