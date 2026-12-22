
import {
    useCallback,
    useEffect,
    useRef,
    useState,
} from 'react';

import { createDefaultGame } from '../data/defaultGame';

import {
    loadGame,
    saveFileExists,
    saveGame,
} from '../services/saveGameService';

import {
    downloadWeapon,
} from '../services/weaponService';

import type {
    GameProgress,
    OperationStatus,
    Weapon,
} from '../types/game';

export function useGameProgress() {
  const [game, setGame] = useState<GameProgress>(
    createDefaultGame
  );

  const [status, setStatus] = useState<OperationStatus>({
    type: 'loading',
    message: 'Checking saved progress...',
  });

  const [isSaving, setIsSaving] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isDownloading, setIsDownloading] = useState(false);
  const [hasSaveFile, setHasSaveFile] = useState(false);

  const busyRef = useRef(true);

  const loadProgress = useCallback(
    async (automatic = false) => {
      if (busyRef.current && !automatic) {
        return;
      }

      busyRef.current = true;
      setIsLoading(true);

      setStatus({
        type: 'loading',
        message: 'Loading game progress...',
      });

      try {
        const result = await loadGame();

        if (result.status === 'success') {
          setGame(result.game);
          setHasSaveFile(true);

          setStatus({
            type: 'success',
            message: automatic
              ? 'Saved game restored automatically!'
              : 'Game progress loaded successfully!',
          });

          return;
        }

        if (result.status === 'missing') {
          setHasSaveFile(false);

          if (automatic) {
            setGame(createDefaultGame());
          }

          setStatus({
            type: 'warning',
            message: automatic
              ? 'No saved game found. New game started.'
              : 'No saved game found. Save your progress first.',
          });

          return;
        }

        if (result.status === 'corrupted') {
          setHasSaveFile(true);

          if (automatic) {
            setGame(createDefaultGame());
          }

          setStatus({
            type: 'error',
            message: automatic
              ? 'Corrupted save detected. Default game loaded.'
              : 'Corrupted save detected. Current progress preserved.',
          });

          return;
        }

        if (automatic) {
          setGame(createDefaultGame());
        }

        setStatus({
          type: 'error',
          message: result.message,
        });
      } catch (error) {
        console.error('Load progress error:', error);

        if (automatic) {
          setGame(createDefaultGame());
        }

        setStatus({
          type: 'error',
          message: 'Failed to load game progress.',
        });
      } finally {
        busyRef.current = false;
        setIsLoading(false);
      }
    },
    []
  );

  useEffect(() => {
    void loadProgress(true);
  }, [loadProgress]);

  const gainExperience = (amount: number) => {
    if (
      busyRef.current ||
      !Number.isFinite(amount) ||
      amount <= 0
    ) {
      return;
    }

    setGame(previous => {
      const hero = { ...previous.hero };

      hero.experience += amount;

      while (
        hero.experience >= hero.experienceToNextLevel
      ) {
        hero.experience -= hero.experienceToNextLevel;

        hero.level += 1;
        hero.maxHealth += 10;
        hero.health = hero.maxHealth;
        hero.baseAttack += 5;
        hero.defense += 2;

        hero.experienceToNextLevel = Math.round(
          hero.experienceToNextLevel * 1.2
        );
      }

      return {
        ...previous,
        hero,
      };
    });

    setStatus({
      type: 'success',
      message: `Training completed! +${amount} XP earned.`,
    });
  };

  const takeDamage = (amount: number) => {
    if (
      busyRef.current ||
      !Number.isFinite(amount) ||
      amount <= 0
    ) {
      return;
    }

    setGame(previous => ({
      ...previous,
      hero: {
        ...previous.hero,
        health: Math.max(
          0,
          previous.hero.health - amount
        ),
      },
    }));

    setStatus({
      type: 'warning',
      message: `Your hero received ${amount} damage.`,
    });
  };

  const healHero = () => {
    if (busyRef.current) {
      return;
    }

    setGame(previous => ({
      ...previous,
      hero: {
        ...previous.hero,
        health: previous.hero.maxHealth,
      },
    }));

    setStatus({
      type: 'success',
      message: 'Your hero has been fully healed.',
    });
  };

  const equipWeapon = (weapon: Weapon) => {
    if (busyRef.current) {
      return;
    }

    setGame(previous => ({
      ...previous,
      weapon: { ...weapon },
    }));

    setStatus({
      type: 'success',
      message: `${weapon.name} equipped successfully.`,
    });
  };

  const restoreGame = (savedGame: GameProgress) => {
    if (busyRef.current) {
      return;
    }

    setGame({
      ...savedGame,
      hero: { ...savedGame.hero },
      weapon: { ...savedGame.weapon },
    });

    setStatus({
      type: 'success',
      message: 'Game progress restored successfully.',
    });
  };

  const resetGame = () => {
    if (busyRef.current) {
      return;
    }

    setGame(createDefaultGame());

    setStatus({
      type: 'warning',
      message:
        'Hero reset. Saved progress and downloaded weapons have not been deleted.',
    });
  };

  const saveProgress = async () => {
    if (busyRef.current) {
      return;
    }

    busyRef.current = true;
    setIsSaving(true);

    setStatus({
      type: 'loading',
      message: 'Saving game progress...',
    });

    try {
      const savedGame = await saveGame({
        ...game,
        currentScreen: 'arsenal',
      });

      setGame(savedGame);
      setHasSaveFile(true);

      setStatus({
        type: 'success',
        message: 'Game progress saved successfully!',
      });
    } catch (error) {
      console.error('Save progress error:', error);

      try {
        setHasSaveFile(saveFileExists());
      } catch {
        setHasSaveFile(false);
      }

      setStatus({
        type: 'error',
        message: 'Failed to save game progress.',
      });
    } finally {
      busyRef.current = false;
      setIsSaving(false);
    }
  };

  const downloadLegendaryWeapon = async () => {
    if (busyRef.current) {
      return;
    }

    busyRef.current = true;
    setIsDownloading(true);

    setStatus({
      type: 'loading',
      message: 'Checking local weapon storage...',
    });

    try {
      const result = await downloadWeapon();

      setGame(previous => ({
        ...previous,
        weapon: { ...result.weapon },
      }));

      setStatus({
        type: 'success',
        message: result.fromCache
          ? 'Dragonfire Blade loaded from local storage and equipped!'
          : 'Dragonfire Blade downloaded and equipped successfully!',
      });
    } catch (error) {
      console.error('Weapon operation error:', error);

      setStatus({
        type: 'error',
        message:
          error instanceof Error
            ? error.message
            : 'Weapon download failed.',
      });
    } finally {
      busyRef.current = false;
      setIsDownloading(false);
    }
  };

  const totalAttack =
    game.hero.baseAttack + game.weapon.attackBonus;

  const experienceProgress = Math.min(
    1,
    game.hero.experience /
      game.hero.experienceToNextLevel
  );

  const isBusy =
    isSaving || isLoading || isDownloading;

  return {
    game,
    status,
    setStatus,
    totalAttack,
    experienceProgress,
    gainExperience,
    takeDamage,
    healHero,
    equipWeapon,
    restoreGame,
    resetGame,
    saveProgress,
    loadProgress,
    downloadLegendaryWeapon,
    isSaving,
    isLoading,
    isDownloading,
    isBusy,
    hasSaveFile,
  };
}
