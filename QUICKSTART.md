# Quick Start Guide

Get up and running with the React Native Starter Template in minutes!

## Prerequisites

- Node.js (v20 or higher)
- For iOS: macOS with Xcode 14+ and CocoaPods
- For Android: JDK 17+ and Android Studio

## Installation

```bash
# 1. Clone the repository
git clone <your-repo-url>
cd RNStarterTemplate

# 2. Install dependencies
npm install

# 3. Install iOS pods (macOS only)
npm run pods
```

## Running the App

### iOS (macOS only)

```bash
npm run ios
```

### Android

```bash
npm run android
```

### Start Metro Bundler (if not auto-started)

```bash
npm start
```

## Essential Commands

### Development

```bash
npm start                # Start Metro bundler
npm run ios             # Run on iOS simulator
npm run android         # Run on Android emulator
npm start -- --reset-cache  # Clear Metro cache
```

### Production Builds

```bash
npm run ios:release     # Build iOS in release mode
npm run android:release # Build Android in release mode
```

### Code Quality

```bash
npm run lint           # Run ESLint
npm run lint:fix       # Fix ESLint issues
npm run format         # Format code with Prettier
npm test              # Run tests
npm run test:watch    # Run tests in watch mode
```

### iOS Maintenance

```bash
npm run pods          # Install CocoaPods
npm run pods:update   # Update CocoaPods
npm run clean:ios     # Clean iOS build
```

### Android Maintenance

```bash
npm run clean:android # Clean Android build
```

## First Steps After Cloning

1. **Rename the project** (if needed):

   ```bash
   npx react-native-rename "YourAppName"
   ```

2. **Customize the theme** in [src/types/theme.ts](src/types/theme.ts)

3. **Update app.json** with your app details

4. **Start building your features!**

## Project Structure

```
RNStarterTemplate/
├── src/
│   ├── components/      # Reusable UI components
│   ├── screens/        # Screen components
│   │   ├── HomeScreen.tsx
│   │   └── SettingsScreen.tsx
│   ├── navigation/     # Navigation setup
│   │   └── AppNavigator.tsx
│   ├── store/          # Redux store
│   │   ├── slices/
│   │   │   ├── themeSlice.ts
│   │   │   └── counterSlice.ts
│   │   ├── hooks.ts
│   │   └── index.ts
│   ├── hooks/          # Custom hooks
│   │   └── useTheme.ts
│   ├── locales/        # Translations
│   │   ├── en.json
│   │   ├── es.json
│   │   └── i18n.ts
│   ├── types/          # TypeScript types
│   │   └── theme.ts
│   └── utils/          # Utility functions
├── App.tsx             # Root component
└── package.json
```

## Features Included

### Dark Theme Support

The template includes a complete dark/light theme system managed through Redux:

```typescript
import {useTheme} from './src/hooks/useTheme';
import {toggleTheme} from './src/store/slices/themeSlice';
import {useAppDispatch} from './src/store/hooks';

const theme = useTheme();
const dispatch = useAppDispatch();

// Use theme colors
<View style={{backgroundColor: theme.colors.background}}>

// Toggle theme
dispatch(toggleTheme());
```

### Localization (i18n)

Multi-language support with English and Spanish included:

```typescript
import { useTranslation } from 'react-i18next';

const { t, i18n } = useTranslation();

// Use translations
<Text>{t('home.welcome')}</Text>;

// Change language
i18n.changeLanguage('es');
```

### Redux State Management

Type-safe Redux with Redux Toolkit:

```typescript
import { useAppSelector, useAppDispatch } from './src/store/hooks';
import { increment } from './src/store/slices/counterSlice';

const count = useAppSelector(state => state.counter.value);
const dispatch = useAppDispatch();

dispatch(increment());
```

## Troubleshooting

### Metro Bundler Issues

```bash
npm start -- --reset-cache
```

### iOS Build Issues

```bash
cd ios
rm -rf Pods Podfile.lock
bundle exec pod install
cd ..
```

### Android Build Issues

```bash
cd android
./gradlew clean
cd ..
```

### Clear Everything

```bash
# Clear npm cache
npm cache clean --force

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install

# Clear Metro bundler cache
npm start -- --reset-cache
```

## Next Steps

- Read the full [README.md](README.md) for detailed documentation
- Check out the example screens in [src/screens/](src/screens/)
- Explore the Redux store setup in [src/store/](src/store/)
- Customize theme colors in [src/types/theme.ts](src/types/theme.ts)
- Add new translations in [src/locales/](src/locales/)

## Support

For issues or questions, please open an issue on GitHub.

---

Happy coding!
