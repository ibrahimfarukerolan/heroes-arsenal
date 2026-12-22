
import { File, Paths } from 'expo-file-system';

import type { GameProgress } from '../types/game';
import { isValidGameProgress } from './gameValidator';

const SAVE_FILE_NAME = 'savegame.json';
const TEMP_FILE_NAME = 'savegame-temp.json';
const BACKUP_FILE_NAME = 'savegame-backup.json';

export type LoadGameResult =
  | {
      status: 'success';
      game: GameProgress;
      recovered?: boolean;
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
  return new File(Paths.document, SAVE_FILE_NAME);
}

function getTempFile(): File {
  return new File(Paths.document, TEMP_FILE_NAME);
}

function getBackupFile(): File {
  return new File(Paths.document, BACKUP_FILE_NAME);
}

function deleteIfExists(file: File): void {
  if (file.exists) {
    file.delete();
  }
}

async function readGameFile(
  file: File
): Promise<LoadGameResult> {
  try {
    if (!file.exists) {
      return {
        status: 'missing',
        message: 'No saved game found.',
      };
    }

    const content = await file.text();

    let data: unknown;

    try {
      data = JSON.parse(content);
    } catch {
      return {
        status: 'corrupted',
        message: 'The save file contains invalid JSON.',
      };
    }

    if (!isValidGameProgress(data)) {
      return {
        status: 'corrupted',
        message: 'The save file contains invalid game data.',
      };
    }

    return {
      status: 'success',
      game: data,
    };
  } catch (error) {
    console.error('File reading error:', error);

    return {
      status: 'error',
      message: 'Unable to read the save file.',
    };
  }
}

export async function saveGame(
  game: GameProgress
): Promise<GameProgress> {
  const saveFile = getSaveFile();
  const tempFile = getTempFile();
  const backupFile = getBackupFile();

  const updatedGame: GameProgress = {
    ...game,
    hero: { ...game.hero },
    weapon: { ...game.weapon },
    lastSaved: new Date().toISOString(),
  };

  if (!isValidGameProgress(updatedGame)) {
    throw new Error('Invalid game progress.');
  }

  try {
    const jsonContent = JSON.stringify(
      updatedGame,
      null,
      2
    );

    deleteIfExists(tempFile);

    tempFile.create();
    tempFile.write(jsonContent);

    const verification = await readGameFile(tempFile);

    if (verification.status !== 'success') {
      throw new Error('Temporary save verification failed.');
    }

    if (saveFile.exists) {
      const previousSave = await readGameFile(saveFile);

      if (previousSave.status === 'success') {
        deleteIfExists(backupFile);
        saveFile.copy(backupFile);
      }

      deleteIfExists(saveFile);
    }

    tempFile.move(saveFile);

    console.log('Game saved successfully.');
    console.log('Save file URI:', saveFile.uri);
    console.log('Saved JSON:', jsonContent);

    return updatedGame;
  } catch (error) {
    console.error('Save game error:', error);

    try {
      const mainFile = getSaveFile();
      const backup = getBackupFile();

      if (!mainFile.exists && backup.exists) {
        const result = await readGameFile(backup);

        if (result.status === 'success') {
          backup.copy(mainFile);
        }
      }
    } catch (recoveryError) {
      console.error(
        'Backup recovery error:',
        recoveryError
      );
    }

    throw new Error('Unable to save game progress.');
  }
}

export async function loadGame(): Promise<LoadGameResult> {
  const mainResult = await readGameFile(getSaveFile());

  if (mainResult.status === 'success') {
    console.log('Game loaded successfully.');

    return mainResult;
  }

  const backupResult = await readGameFile(
    getBackupFile()
  );

  if (backupResult.status === 'success') {
    console.warn('Game recovered from backup.');

    return {
      status: 'success',
      game: backupResult.game,
      recovered: true,
    };
  }

  const tempResult = await readGameFile(
    getTempFile()
  );

  if (tempResult.status === 'success') {
    console.warn('Game recovered from temporary save.');

    return {
      status: 'success',
      game: tempResult.game,
      recovered: true,
    };
  }

  return mainResult;
}

export function saveFileExists(): boolean {
  return (
    getSaveFile().exists ||
    getBackupFile().exists ||
    getTempFile().exists
  );
}

export function getSaveFileUri(): string {
  return getSaveFile().uri;
}
