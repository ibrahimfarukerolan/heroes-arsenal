import { File, Paths } from 'expo-file-system';

import type { GameProgress } from '../types/game';
import { isValidGameProgress } from './gameValidator';

const SAVE_FILE_NAME = 'savegame.json';

export type LoadGameResult =
  | {
      status: 'success';
      game: GameProgress;
    }
  | {
      status: 'missing';
      message: string;
    }
  | {
      status: 'corrupted';
      message: string;
    }
  | {
      status: 'error';
      message: string;
    };

function getSaveFile(): File {
  return new File(
    Paths.document,
    SAVE_FILE_NAME
  );
}

export async function saveGame(
  game: GameProgress
): Promise<GameProgress> {
  const saveFile = getSaveFile();

  const updatedGame: GameProgress = {
    ...game,
    hero: { ...game.hero },
    weapon: { ...game.weapon },
    lastSaved: new Date().toISOString(),
  };

  if (!isValidGameProgress(updatedGame)) {
    throw new Error('Invalid game progress.');
  }

  const jsonContent = JSON.stringify(
    updatedGame,
    null,
    2
  );

  try {
    if (!saveFile.exists) {
      saveFile.create();
    }

    saveFile.write(jsonContent);

    console.log('Game saved successfully.');
    console.log('Save file URI:', saveFile.uri);
    console.log('Saved JSON:', jsonContent);

    return updatedGame;
  } catch (error) {
    console.error('Save game error:', error);

    throw new Error(
      'Unable to save game progress.'
    );
  }
}

export async function loadGame(): Promise<LoadGameResult> {
  try {
    const saveFile = getSaveFile();

    if (!saveFile.exists) {
      return {
        status: 'missing',
        message: 'No saved game found.',
      };
    }

    const content = await saveFile.text();

    let parsedData: unknown;

    try {
      parsedData = JSON.parse(content);
    } catch (error) {
      console.error('Invalid JSON:', error);

      return {
        status: 'corrupted',
        message: 'The save file contains invalid JSON.',
      };
    }

    if (!isValidGameProgress(parsedData)) {
      return {
        status: 'corrupted',
        message: 'The save file contains invalid game data.',
      };
    }

    console.log('Game loaded successfully.');
    console.log('Loaded JSON:', parsedData);

    return {
      status: 'success',
      game: parsedData,
    };
  } catch (error) {
    console.error('Load game error:', error);

    return {
      status: 'error',
      message: 'Unable to read the save file.',
    };
  }
}

export function saveFileExists(): boolean {
  return getSaveFile().exists;
}

export function getSaveFileUri(): string {
  return getSaveFile().uri;
}