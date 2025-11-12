# React Native Starter Template

A production-ready React Native template with TypeScript, Redux Toolkit, Dark Theme support, and i18n localization. Built with the latest React Native 0.82.1 and React 19.

## Features

- **TypeScript** - Full TypeScript support for type safety
- **Redux Toolkit** - Modern Redux state management with RTK
- **Dark Theme** - Built-in dark/light theme switching
- **Localization (i18n)** - Multi-language support with react-i18next (English & Spanish included)
- **Navigation** - React Navigation v7 with native stack
- **Modern Architecture** - Clean folder structure and best practices
- **Production Ready** - Configured and ready to customize for your project

## Tech Stack

- React Native 0.82.1
- React 19
- TypeScript 5.7.2
- Redux Toolkit 2.5.0
- React Navigation 7.x
- i18next & react-i18next
- React Native Safe Area Context

## Project Structure

```
src/
├── components/       # Reusable UI components
├── screens/         # Screen components
├── navigation/      # Navigation configuration
├── store/          # Redux store and slices
│   ├── slices/     # Redux slices
│   ├── hooks.ts    # Typed Redux hooks
│   └── index.ts    # Store configuration
├── hooks/          # Custom React hooks
├── locales/        # i18n translation files
│   ├── en.json     # English translations
│   ├── es.json     # Spanish translations
│   └── i18n.ts     # i18n configuration
├── types/          # TypeScript type definitions
└── utils/          # Utility functions
```

## Quick Start

### Prerequisites

Before you begin, ensure you have completed the [React Native Environment Setup](https://reactnative.dev/docs/set-up-your-environment).

### Installation

1. **Clone or use this template**

   ```bash
   git clone <your-repo-url>
   cd RNStarterTemplate
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **iOS Setup (macOS only)**

   ```bash
   # Install Ruby dependencies
   bundle install

   # Install CocoaPods dependencies
   cd ios && bundle exec pod install && cd ..
   ```

### Running the App

#### Development Mode

```bash
# Start Metro bundler
npm start

# Run on iOS (macOS only)
npm run ios

# Run on Android
npm run android
```

#### Production Build

```bash
# iOS
npm run ios:release

# Android
npm run android:release
```

## Available Scripts

- `npm start` - Start Metro bundler
- `npm run ios` - Run on iOS simulator (macOS only)
- `npm run android` - Run on Android emulator/device
- `npm test` - Run tests with Jest
- `npm run lint` - Run ESLint
- `npm run format` - Format code with Prettier

## Using This Template

### 1. Rename Your Project

To rename the project from "RNStarterTemplate" to your app name:

```bash
# Using react-native-rename (recommended)
npx react-native-rename "YourAppName"

# Or manually update:
# - app.json
# - package.json
# - iOS: ios/RNStarterTemplate.xcodeproj
# - Android: android/app/src/main/java/com/rnstartertemplate
```

### 2. Customize Theme

Edit theme colors in [src/types/theme.ts](src/types/theme.ts):

```typescript
export const lightTheme: Theme = {
  colors: {
    primary: '#007AFF', // Change your primary color
    background: '#FFFFFF',
    // ... customize other colors
  },
  // ... spacing and border radius
};
```

### 3. Add New Languages

1. Create a new translation file in [src/locales/](src/locales/) (e.g., `fr.json`)
2. Add translations following the structure in `en.json`
3. Import and register in [src/locales/i18n.ts](src/locales/i18n.ts):

```typescript
import fr from './fr.json';

const resources = {
  en: { translation: en },
  es: { translation: es },
  fr: { translation: fr }, // Add new language
};
```

### 4. Add Redux Slices

Create new slices in [src/store/slices/](src/store/slices/) and add to store:

```typescript
// src/store/slices/userSlice.ts
import {createSlice} from '@reduxjs/toolkit';

const userSlice = createSlice({
  name: 'user',
  initialState: { ... },
  reducers: { ... },
});

export default userSlice.reducer;

// src/store/index.ts
import userReducer from './slices/userSlice';

export const store = configureStore({
  reducer: {
    theme: themeReducer,
    counter: counterReducer,
    user: userReducer, // Add new slice
  },
});
```

### 5. Add New Screens

1. Create screen component in [src/screens/](src/screens/)
2. Add to navigation in [src/navigation/AppNavigator.tsx](src/navigation/AppNavigator.tsx):

```typescript
<Stack.Screen
  name="YourScreen"
  component={YourScreen}
  options={{ title: 'Your Screen' }}
/>
```

## Key Features Explained

### Dark Theme

Theme switching is managed through Redux. Use the `useTheme` hook in any component:

```typescript
import { useTheme } from '../hooks/useTheme';
import { toggleTheme } from '../store/slices/themeSlice';
import { useAppDispatch } from '../store/hooks';

const MyComponent = () => {
  const theme = useTheme();
  const dispatch = useAppDispatch();

  return (
    <View style={{ backgroundColor: theme.colors.background }}>
      <Button onPress={() => dispatch(toggleTheme())} />
    </View>
  );
};
```

### Localization

Use the `useTranslation` hook from react-i18next:

```typescript
import { useTranslation } from 'react-i18next';

const MyComponent = () => {
  const { t, i18n } = useTranslation();

  return <Text>{t('home.welcome')}</Text>;
};

// Change language
i18n.changeLanguage('es');
```

### Redux State Management

Use typed hooks for Redux:

```typescript
import { useAppSelector, useAppDispatch } from '../store/hooks';
import { increment } from '../store/slices/counterSlice';

const MyComponent = () => {
  const count = useAppSelector(state => state.counter.value);
  const dispatch = useAppDispatch();

  return <Button onPress={() => dispatch(increment())} />;
};
```

## Troubleshooting

### Metro Bundler Cache Issues

```bash
npm start -- --reset-cache
```

### iOS Build Errors

```bash
cd ios
bundle exec pod deintegrate
bundle exec pod install
cd ..
```

### Android Build Errors

```bash
cd android
./gradlew clean
cd ..
```

## Environment Setup

For detailed setup instructions, see the [React Native Environment Setup Guide](https://reactnative.dev/docs/set-up-your-environment).

### macOS Requirements (iOS Development)

- Xcode 14 or later
- CocoaPods
- Ruby (for CocoaPods)

### Windows/Linux/macOS (Android Development)

- JDK 17 or later
- Android Studio
- Android SDK

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Resources

- [React Native Documentation](https://reactnative.dev/)
- [Redux Toolkit Documentation](https://redux-toolkit.js.org/)
- [React Navigation Documentation](https://reactnavigation.org/)
- [i18next Documentation](https://www.i18next.com/)

## Support

If you have any questions or run into issues, please open an issue on GitHub.

---

Built with ❤️ using React Native
