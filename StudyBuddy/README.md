# StudyBuddy

**Your Friendly AI Companion for Smarter Studying.**

StudyBuddy is being built phase by phase as a real Android-first React Native app. This repository currently contains the Expo/TypeScript foundation, a working welcome-to-profile flow, local starter-profile storage, Buddy's native mascot illustration, and the five-section navigation shell. The other app features are intentionally not claimed as complete yet.

## Architecture

- **Mobile app:** Expo + React Native + TypeScript, with Expo Router for file-based navigation.
- **UI:** reusable components and shared light/dark theme tokens in `src/`.
- **Local foundation:** AsyncStorage is used only for the non-sensitive starter profile in this phase.
- **Planned backend:** FastAPI REST API, Supabase Auth/PostgreSQL/Storage, with RLS. Backend work starts only after the Android foundation is verified.
- **Planned planner:** deterministic availability/conflict checks first; AI will provide recommendations and extraction, not enforce schedule constraints.

Data flow planned for later phases:

```text
Expo Android app → authenticated FastAPI API → Supabase Auth / PostgreSQL / Storage
                                      └──────→ AI provider (server-side key only)
```

No API keys or credentials belong in the mobile app. There is no backend or AI connection in this foundation build.

## Current implementation

- Welcome screen and responsive pastel theme.
- Original Buddy mascot drawn from native React Native views (happy, studying, thinking, celebrating, sleeping, and encouraging expressions are available).
- Short onboarding form for a name and education level, including validation.
- Starter profile persists locally on the device; the Profile tab can edit or remove it.
- Expo Router stack and bottom tabs: Home, Timetable, AI Planner, Progress, and Profile.
- Clear empty/in-progress states for features that have not been implemented yet.

## Prerequisites

The generated Expo SDK in this project requires **Node.js 22.13 or newer**. The current `.nvmrc` selects Node 22. Android execution additionally requires Android Studio, Android SDK Platform Tools, and an emulator or a physical Android device.

### 1. Install Node.js

- **Windows:** install the current Node.js LTS from [nodejs.org](https://nodejs.org/) (or `winget install OpenJS.NodeJS.LTS`), then reopen the terminal. Confirm `node --version` is `v22.13.0` or newer.
- **macOS:** install Node.js LTS from [nodejs.org](https://nodejs.org/) or use Homebrew (`brew install node`). Confirm the installed version is 22.13 or newer.
- **Linux/macOS with nvm:** install nvm from its official repository, then run:

  ```bash
  nvm install 22
  nvm use 22
  node --version
  npm --version
  ```

### 2. Install Android Studio and the SDK

1. Install Android Studio from [developer.android.com/studio](https://developer.android.com/studio).
2. In **SDK Manager**, install the Android SDK platform recommended by the installed Expo/React Native version, **Android SDK Platform-Tools**, **Android SDK Build-Tools**, and **Android Emulator**.
3. In **Device Manager**, create and start a Pixel Android Virtual Device. Alternatively, connect an Android phone with Developer Options and USB debugging enabled.
4. Confirm `adb --version` works and `adb devices` lists the emulator/device.
5. If the SDK is not detected automatically, set `ANDROID_HOME` to the SDK directory and add its `platform-tools` directory to `PATH`.
   - Linux: usually `$HOME/Android/Sdk`
   - macOS: usually `$HOME/Library/Android/sdk`
   - Windows: usually `%LOCALAPPDATA%\Android\Sdk`

For Linux/macOS shells, a typical setup (adjust the directory if yours differs) is:

```bash
export ANDROID_HOME="$HOME/Android/Sdk"
export ANDROID_SDK_ROOT="$ANDROID_HOME"
export PATH="$PATH:$ANDROID_HOME/platform-tools:$ANDROID_HOME/emulator:$ANDROID_HOME/cmdline-tools/latest/bin"
```

Add those lines to `~/.bashrc` or `~/.zshrc` so they persist. On Windows, add `ANDROID_HOME` and the SDK `platform-tools` directory through **System Properties → Environment Variables**.

### 3. Install Expo Go for a physical-device smoke test

Install **Expo Go** from Google Play. Expo Go is for early development only; a custom development build and EAS build will be configured later when native modules and release requirements are established.

## Run the project

From the `StudyBuddy` directory:

```bash
npm install
npm run typecheck
npx expo start
```

- Press **`a`** in the Expo terminal to open a running Android emulator.
- Or scan the Expo QR code with Expo Go on an Android phone (use `npx expo start --tunnel` if the phone and computer cannot reach each other on the local network).
- For a browser smoke test, run `npm run web`.

`npm run android` is a shortcut for starting Expo and opening Android. It does not create a release APK; release builds are a later deployment phase.

## Project structure

```text
StudyBuddy/
├── app/                       # Expo Router routes
│   ├── (tabs)/                # Home, Timetable, AI Planner, Progress, Profile
│   ├── _layout.tsx            # Root stack and status bar
│   ├── index.tsx              # Welcome screen
│   └── onboarding.tsx         # Local starter-profile setup
├── src/
│   ├── components/            # Buddy, buttons, honest empty states
│   ├── services/              # Local profile storage (backend client comes later)
│   └── theme/                 # Palette, light/dark tokens, spacing, radii
├── assets/                    # Expo icon/splash assets from project template
├── backend/                   # Reserved for the later FastAPI phase
├── docs/                      # Architecture and development checklist
├── tests/                     # Test suite added as features are implemented
├── app.json
├── package.json
└── README.md
```

## Development checklist

See [`docs/DEVELOPMENT_STATUS.md`](docs/DEVELOPMENT_STATUS.md) for completed, pending, and blocked work. The next milestone is to verify this app on an Android emulator/device, then continue Phase 2 with authentication/onboarding screens and a real dashboard. Supabase, FastAPI, timetable extraction, notifications, and AI scheduling are not connected yet.

**Dependency note:** the current dependency tree reports three moderate transitive `minimatch` advisories under Expo's fingerprint dependency. The suggested automatic force-fix downgrades Expo across a major SDK version, so it was intentionally not applied; review the dependency chain before release.

## Project identity

The current Android application ID is `com.studybuddy.app` as a development placeholder. Choose and confirm a globally unique ID before publishing; changing it after release creates a separate Play Store app.
