
import { File, Paths } from 'expo-file-system';

import type { Weapon } from '../types/game';

const REMOTE_BASE_URL =
  'https://raw.githubusercontent.com/ibrahimfarukerolan/heroes-arsenal/main/remote-assets';

const METADATA_FILE = 'dragonfire-blade.json';
const IMAGE_FILE = 'dragonfire-blade.png';

interface RemoteWeapon {
  version: number;
  id: string;
  name: string;
  rarity: 'legendary';
  attackBonus: number;
  criticalChance: number;
  description: string;
  imageFile: string;
}

export interface WeaponDownloadResult {
  weapon: Weapon;
  fromCache: boolean;
}

function getMetadataFile(): File {
  return new File(Paths.document, METADATA_FILE);
}

function getImageFile(): File {
  return new File(Paths.document, IMAGE_FILE);
}

function isValidRemoteWeapon(
  data: unknown
): data is RemoteWeapon {
  if (
    typeof data !== 'object' ||
    data === null ||
    Array.isArray(data)
  ) {
    return false;
  }

  const weapon = data as Record<string, unknown>;

  return (
    weapon.version === 1 &&
    weapon.id === 'dragonfire-blade' &&
    typeof weapon.name === 'string' &&
    weapon.name.trim().length > 0 &&
    weapon.rarity === 'legendary' &&
    typeof weapon.attackBonus === 'number' &&
    Number.isFinite(weapon.attackBonus) &&
    weapon.attackBonus >= 0 &&
    typeof weapon.criticalChance === 'number' &&
    Number.isFinite(weapon.criticalChance) &&
    weapon.criticalChance >= 0 &&
    weapon.criticalChance <= 100 &&
    typeof weapon.description === 'string' &&
    weapon.imageFile === IMAGE_FILE
  );
}

function createWeapon(data: RemoteWeapon): Weapon {
  return {
    id: data.id,
    name: data.name,
    rarity: data.rarity,
    attackBonus: data.attackBonus,
    criticalChance: data.criticalChance,
    imageFile: data.imageFile,
    downloaded: true,
  };
}

async function isValidPng(file: File): Promise<boolean> {
  if (!file.exists || file.size < 8) {
    return false;
  }

  const bytes = await file.bytes();

  const pngSignature = [
    137, 80, 78, 71, 13, 10, 26, 10,
  ];

  return pngSignature.every(
    (value, index) => bytes[index] === value
  );
}

async function loadCachedWeapon(): Promise<Weapon | null> {
  try {
    const metadataFile = getMetadataFile();
    const imageFile = getImageFile();

    if (
      !metadataFile.exists ||
      !imageFile.exists
    ) {
      return null;
    }

    if (!(await isValidPng(imageFile))) {
      return null;
    }

    const content = await metadataFile.text();
    const data: unknown = JSON.parse(content);

    if (!isValidRemoteWeapon(data)) {
      return null;
    }

    console.log('Weapon loaded from local storage.');

    return createWeapon(data);
  } catch (error) {
    console.error('Cached weapon error:', error);
    return null;
  }
}

export function getWeaponImageUri(
  weapon: Weapon
): string | null {
  if (
    !weapon.downloaded ||
    weapon.imageFile !== IMAGE_FILE
  ) {
    return null;
  }

  try {
    const imageFile = getImageFile();

    return imageFile.exists
      ? imageFile.uri
      : null;
  } catch {
    return null;
  }
}

export async function downloadWeapon():
  Promise<WeaponDownloadResult> {

  const cachedWeapon = await loadCachedWeapon();

  if (cachedWeapon) {
    return {
      weapon: cachedWeapon,
      fromCache: true,
    };
  }

  const temporaryMetadata = new File(
    Paths.document,
    'dragonfire-temp.json'
  );

  const temporaryImage = new File(
    Paths.document,
    'dragonfire-temp.png'
  );

  try {
    console.log('Downloading weapon metadata...');

    await File.downloadFileAsync(
      `${REMOTE_BASE_URL}/${METADATA_FILE}`,
      temporaryMetadata,
      { idempotent: true }
    );

    const content = await temporaryMetadata.text();

    const data: unknown = JSON.parse(content);

    if (!isValidRemoteWeapon(data)) {
      throw new Error('Invalid remote weapon data.');
    }

    console.log('Downloading weapon image...');

    await File.downloadFileAsync(
      `${REMOTE_BASE_URL}/${IMAGE_FILE}`,
      temporaryImage,
      { idempotent: true }
    );

    if (!(await isValidPng(temporaryImage))) {
      throw new Error('Invalid weapon image.');
    }

    const metadataFile = getMetadataFile();
    const imageFile = getImageFile();

    if (metadataFile.exists) {
      metadataFile.delete();
    }

    if (imageFile.exists) {
      imageFile.delete();
    }

    temporaryImage.move(imageFile);
    temporaryMetadata.move(metadataFile);

    console.log('Weapon downloaded successfully.');
    console.log('Local image URI:', imageFile.uri);

    return {
      weapon: createWeapon(data),
      fromCache: false,
    };
  } catch (error) {
    console.error('Weapon download error:', error);

    throw new Error(
      'Unable to download weapon. Check your internet connection and try again.'
    );
  } finally {
    try {
      if (temporaryMetadata.exists) {
        temporaryMetadata.delete();
      }

      if (temporaryImage.exists) {
        temporaryImage.delete();
      }
    } catch (error) {
      console.warn('Temporary file cleanup error:', error);
    }
  }
}
