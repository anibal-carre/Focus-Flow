# FocusFlow – Pomodoro Productivity Tracker

FocusFlow is a React Native mobile application built with Expo. It helps users organize focused work sessions with a Pomodoro timer, track completed sessions, and personalize timer settings.

## Features

- Focus, short-break, and long-break timer modes.
- Start, pause, and reset controls.
- Customizable timer durations.
- Optional vibration feedback when a timer finishes.
- Statistics for completed focus sessions and total focus time.
- Local persistence for settings and session history using AsyncStorage.
- Three screens: Focus, Stats, and Settings.

## Technology

- React Native
- Expo SDK 56
- JavaScript
- AsyncStorage for local device storage

## Requirements

- Node.js 20.19 or newer.
- npm.
- Expo Go on a compatible Android device, or an Android emulator.
- For iOS development, a Mac with Xcode is required.

## Getting started

1. Clone this repository:

   ```bash
   git clone https://github.com/anibal-carre/pomodoro-react-native.git
   cd pomodoro-react-native
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Check the Expo dependency setup:

   ```bash
   npx expo install --fix
   npx expo-doctor
   ```

4. Start the development server:

   ```bash
   npx expo start
   ```

5. Scan the QR code with Expo Go on Android, or launch an emulator from the Expo terminal.

## Project structure

```text
.
├── App.js
├── app.json
├── babel.config.js
├── package.json
└── src
    ├── components
    │   ├── BottomNavigation.js
    │   └── PrimaryButton.js
    ├── constants.js
    ├── screens
    │   ├── FocusScreen.js
    │   ├── SettingsScreen.js
    │   └── StatsScreen.js
    ├── storage.js
    └── utils
        └── time.js
```

## How to use

1. Open the Focus tab.
2. Select Focus, Short break, or Long break.
3. Press Start focus to begin the countdown. Press Pause to pause it.
4. Press Reset to restore the selected timer's full duration.
5. Open Settings to change timer lengths and vibration feedback, then save your preferences.
6. Open Stats to review completed sessions and total focus time.

Completed sessions and saved settings remain on the device after the app is closed and reopened.

## Testing checklist

- [ ] Start the focus timer and confirm that the countdown decreases.
- [ ] Pause the timer and confirm that the countdown stops.
- [ ] Reset the timer and confirm that the selected duration returns.
- [ ] Change each timer duration, save, and reopen the app.
- [ ] Complete a short test session and confirm it appears in Stats.
- [ ] Close and reopen the app and confirm the session history remains.
- [ ] Turn vibration feedback off and verify the preference is saved.

## Notes

This project is intended as a learning and portfolio application. The timer runs while the app is active; background execution and operating-system notifications are not included in this version.
