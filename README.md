
# ⚔️ The Hero's Arsenal

![React Native](https://img.shields.io/badge/React_Native-20232A?logo=react)
![Expo](https://img.shields.io/badge/Expo-000020?logo=expo)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)

## Project Overview

The Hero's Arsenal is a React Native mobile RPG application
developed using the Expo framework as part of Lab 10 for the
Development of Hybrid Mobile Applications course.

The application continues the adventure from The Ancient
Chamber, allowing players to manage their hero, improve
character statistics, download legendary weapons and
persist their game progress using the local file system.

## Features

### Hero Management

- Dynamic character statistics
- Experience points and leveling system
- Training and battle simulation
- Health restoration
- Character reset functionality
- Dynamic attack calculations

### Game Progress

- Save and load game progress
- JSON-based persistent storage
- Automatic restoration when entering the arsenal
- Save file validation
- Backup recovery mechanism
- Last saved timestamp
- Operation status notifications

### Weapon Management

- Default Iron Sword with bundled image
- Downloadable legendary Dragonfire Blade
- Remote weapon metadata in JSON format
- Remote PNG image downloading
- Persistent local weapon storage
- Offline weapon loading
- Automatic equipment and statistic updates

### Error Handling

- Missing save file detection
- Corrupted JSON detection
- Invalid game data validation
- Network failure handling
- Missing weapon image fallback
- Recovery from previous valid saves
- Default game initialization

## Technologies

| Technology | Purpose |
|---|---|
| React Native | Mobile application development |
| Expo | Development framework |
| TypeScript | Type-safe application logic |
| Expo Router | Screen navigation |
| Expo File System | Local storage and file downloading |
| React Hooks | State management |
| GitHub | Remote weapon asset hosting |
| JSON | Game progress and weapon metadata |
| Python and Pillow | Original weapon asset generation |

## Application Architecture

```mermaid
flowchart TD
    A[Home Screen] --> B[Arsenal Screen]
    B --> C[Game Progress Hook]
    C --> D[Save Game Service]
    C --> E[Weapon Service]
    D --> F[Game Data Validator]
    D --> G[Expo File System]
    E --> G
    E --> H[GitHub Remote Assets]
    G --> I[Game Save and Backup]
    G --> J[Local Weapon Cache]
```

## Project Structure

```text
heroes-arsenal/
├── assets/
│   └── weapons/
│       └── iron-sword.png
├── remote-assets/
│   ├── dragonfire-blade.json
│   └── dragonfire-blade.png
├── scripts/
│   └── generate_weapons.py
├── src/
│   ├── app/
│   │   ├── _layout.tsx
│   │   ├── index.tsx
│   │   └── arsenal.tsx
│   ├── data/
│   │   └── defaultGame.ts
│   ├── hooks/
│   │   └── useGameProgress.ts
│   ├── services/
│   │   ├── gameValidator.ts
│   │   ├── saveGameService.ts
│   │   └── weaponService.ts
│   └── types/
│       └── game.ts
├── app.json
├── package.json
└── README.md
```

The structure above shows the main project files.

## Weapon Statistics

| Attribute | Iron Sword | Dragonfire Blade |
|---|---|---|
| Rarity | Common | Legendary |
| Attack Bonus | +10 | +35 |
| Critical Chance | 5% | 15% |
| Image Source | Bundled asset | Remote download |
| Offline Availability | Yes | After first download |

## Game Progress Format

Game progress is stored as a structured JSON file.

Example:

```json
{
  "version": 1,
  "hero": {
    "name": "Ancient Guardian",
    "heroClass": "Warrior",
    "level": 6,
    "experience": 200,
    "experienceToNextLevel": 1200,
    "health": 70,
    "maxHealth": 110,
    "baseAttack": 20,
    "defense": 17
  },
  "weapon": {
    "id": "dragonfire-blade",
    "name": "Dragonfire Blade",
    "rarity": "legendary",
    "attackBonus": 35,
    "criticalChance": 15,
    "imageFile": "dragonfire-blade.png",
    "downloaded": true
  },
  "currentScreen": "arsenal",
  "lastSaved": "2026-12-22T20:00:00.000Z"
}
```

## Local File Storage

The application uses the Expo File System document directory.

| File | Purpose |
|---|---|
| savegame.json | Main game progress |
| savegame-temp.json | Temporary save during writing |
| savegame-backup.json | Previous valid save |
| dragonfire-blade.json | Downloaded weapon metadata |
| dragonfire-blade.png | Downloaded weapon image |

Temporary files are also used during weapon downloading.

## Remote Weapon Server

The downloadable weapon resources are hosted on GitHub.

- [Weapon Metadata](https://raw.githubusercontent.com/ibrahimfarukerolan/heroes-arsenal/main/remote-assets/dragonfire-blade.json)
- [Weapon Image](https://raw.githubusercontent.com/ibrahimfarukerolan/heroes-arsenal/main/remote-assets/dragonfire-blade.png)

The application checks persistent local storage before
requesting remote resources. Previously downloaded weapons
can be equipped without an internet connection.

## Installation

### Prerequisites

- Node.js
- npm
- Git
- Expo Go on a compatible mobile device

### Clone the Repository

```bash
git clone https://github.com/ibrahimfarukerolan/heroes-arsenal.git
cd heroes-arsenal
```

### Install Dependencies

```bash
npm install
```

### Start the Application

```bash
npx expo start
```

Alternatively, use tunnel mode:

```bash
npx expo start --tunnel --clear
```

Scan the QR code using a compatible mobile device.

### TypeScript Validation

```bash
npx tsc --noEmit
```

## How to Play

1. Launch the application.
2. Enter the Hero's Arsenal.
3. Train the hero to gain experience points.
4. Simulate battles and restore health when necessary.
5. Download and equip the Dragonfire Blade.
6. Save the current game progress.
7. Load the saved game whenever required.

## Testing

| Test Scenario | Result |
|---|---|
| Application startup | Passed |
| Screen navigation | Passed |
| Hero statistics | Passed |
| Experience and leveling | Passed |
| Battle and healing | Passed |
| Save game progress | Passed |
| Load game progress | Passed |
| Automatic progress restoration | Passed |
| Remote JSON downloading | Passed |
| Remote PNG downloading | Passed |
| Weapon equipment | Passed |
| Offline weapon caching | Passed |
| Missing save file | Passed |
| Corrupted save file | Passed |
| Invalid game data | Passed |
| Network failure | Passed |
| Missing weapon image | Passed |
| Backup recovery | Passed |
| TypeScript validation | Passed |

## Limitations

- The application uses a single game save slot.
- Equipment changes must be saved manually.
- The first legendary weapon download requires internet access.
- Expo Go may require connectivity to load the development bundle.
- Backup recovery cannot protect against every storage failure.
- The weapon download does not involve real-money purchases.

## Academic Information

- Course: Development of Hybrid Mobile Applications
- Assignment: Lab 10
- Project: The Hero's Arsenal
- Author: Ibrahim Faruk Erolan
- Year: 2026

## Conclusion

The Hero's Arsenal demonstrates persistent file management,
structured JSON storage, remote resource downloading,
offline resource caching and robust error handling within
a React Native mobile application.

The project fulfills the six core requirements of Lab 10
and extends them with interactive RPG mechanics and
backup-based save recovery.
