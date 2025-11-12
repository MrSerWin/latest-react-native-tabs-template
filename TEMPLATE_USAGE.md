# Using This Template for New Projects

This guide explains how to use this template to create new React Native projects.

## Method 1: GitHub Template (Recommended)

If you've pushed this to GitHub as a template repository:

1. Go to your template repository on GitHub
2. Click "Use this template" button
3. Create a new repository from the template
4. Clone your new repository
5. Follow the setup steps below

## Method 2: Direct Clone

```bash
# Clone the template
git clone <template-repo-url> MyNewProject
cd MyNewProject

# Remove the old git history
rm -rf .git

# Initialize new git repository
git init
git add .
git commit -m "Initial commit from RN Starter Template"
```

## Setup Steps for New Project

### 1. Install Dependencies

```bash
npm install
```

### 2. Rename the Project

**Option A: Using react-native-rename (Recommended)**

```bash
npx react-native-rename "MyNewProjectName"
```

**Option B: Manual Rename**

Update the following files:

- `app.json` - Change "name" and "displayName"
- `package.json` - Change "name"
- iOS: Rename in Xcode project
- Android: Update `android/app/src/main/res/values/strings.xml`

### 3. Update Package Metadata

Edit [package.json](package.json):

```json
{
  "name": "your-project-name",
  "version": "1.0.0",
  "description": "Your project description",
  ...
}
```

### 4. Reinstall iOS Pods (macOS only)

```bash
cd ios
rm -rf Pods Podfile.lock
bundle exec pod install
cd ..
```

### 5. Customize App Configuration

Update [app.json](app.json):

```json
{
  "name": "YourAppName",
  "displayName": "Your App Name"
}
```

### 6. Customize Theme

Edit [src/types/theme.ts](src/types/theme.ts) to match your brand colors:

```typescript
export const lightTheme: Theme = {
  colors: {
    primary: '#YourColor', // Your brand color
    background: '#FFFFFF',
    // ... other colors
  },
  // ... spacing and border radius
};
```

### 7. Update App Identifiers

**iOS**: Open `ios/RNStarterTemplate.xcworkspace` in Xcode

- Update Bundle Identifier
- Update Team/Signing

**Android**: Edit `android/app/build.gradle`

```gradle
defaultConfig {
    applicationId "com.yourcompany.yourapp"
    // ...
}
```

### 8. Add Your Features

Now you're ready to build your app! The template provides:

- ✅ Redux store configured
- ✅ Dark theme support
- ✅ Localization (i18n) set up
- ✅ Navigation ready
- ✅ TypeScript configured
- ✅ Example screens to learn from

## Customization Guide

### Adding New Redux Slices

Create a new slice in `src/store/slices/`:

```typescript
// src/store/slices/userSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface UserState {
  name: string;
  email: string;
}

const initialState: UserState = {
  name: '',
  email: '',
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<UserState>) => {
      state.name = action.payload.name;
      state.email = action.payload.email;
    },
  },
});

export const { setUser } = userSlice.actions;
export default userSlice.reducer;
```

Add to store in `src/store/index.ts`:

```typescript
import userReducer from './slices/userSlice';

export const store = configureStore({
  reducer: {
    theme: themeReducer,
    counter: counterReducer,
    user: userReducer, // Add your slice
  },
});
```

### Adding New Languages

1. Create translation file: `src/locales/fr.json`
2. Copy structure from `en.json`
3. Register in `src/locales/i18n.ts`:

```typescript
import fr from './fr.json';

const resources = {
  en: { translation: en },
  es: { translation: es },
  fr: { translation: fr }, // Add new language
};
```

### Adding New Screens

1. Create screen component: `src/screens/ProfileScreen.tsx`

```typescript
import React from 'react';
import { View, Text } from 'react-native';
import { useTheme } from '../hooks/useTheme';
import { useTranslation } from 'react-i18next';

export const ProfileScreen: React.FC = () => {
  const theme = useTheme();
  const { t } = useTranslation();

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <Text style={{ color: theme.colors.text }}>{t('profile.title')}</Text>
    </View>
  );
};
```

2. Add to navigation in `src/navigation/AppNavigator.tsx`:

```typescript
import { ProfileScreen } from '../screens/ProfileScreen';

// Update type
export type RootStackParamList = {
  Home: undefined;
  Settings: undefined;
  Profile: undefined; // Add new screen type
};

// Add screen to navigator
<Stack.Screen
  name="Profile"
  component={ProfileScreen}
  options={{ title: t('profile.title') }}
/>;
```

3. Add translations in `src/locales/en.json`:

```json
{
  "profile": {
    "title": "Profile"
  }
}
```

### Creating Reusable Components

Create components in `src/components/`:

```typescript
// src/components/Button.tsx
import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { useTheme } from '../hooks/useTheme';

interface ButtonProps {
  title: string;
  onPress: () => void;
}

export const Button: React.FC<ButtonProps> = ({ title, onPress }) => {
  const theme = useTheme();

  const styles = StyleSheet.create({
    button: {
      backgroundColor: theme.colors.primary,
      padding: theme.spacing.md,
      borderRadius: theme.borderRadius.md,
    },
    text: {
      color: theme.colors.buttonText,
      fontWeight: '600',
    },
  });

  return (
    <TouchableOpacity style={styles.button} onPress={onPress}>
      <Text style={styles.text}>{title}</Text>
    </TouchableOpacity>
  );
};
```

## Cleaning Up Template Examples

Once you're comfortable with the template, you may want to remove example code:

### Remove Counter Demo

1. Delete `src/store/slices/counterSlice.ts`
2. Remove from `src/store/index.ts`
3. Update `HomeScreen.tsx` to remove counter UI

### Simplify Home Screen

Edit `src/screens/HomeScreen.tsx` to show your app's content

### Remove Example Translations

Update `src/locales/en.json` and `src/locales/es.json` with only your translations

## Best Practices

1. **Keep the folder structure** - It's organized for scalability
2. **Use typed Redux hooks** - Import from `src/store/hooks.ts`
3. **Use the theme system** - Don't hardcode colors
4. **Use translations** - Even if you only support one language initially
5. **Follow TypeScript patterns** - Type everything properly
6. **Test your app** - Add tests as you build features

## Environment Variables

For API keys and environment-specific config, consider using:

- `react-native-config` for environment variables
- `react-native-dotenv` for .env files

Add to `.gitignore`:

```
.env
.env.local
.env.development
.env.production
```

## Common Modifications

### Change App Icon

- iOS: Replace images in `ios/RNStarterTemplate/Images.xcassets/AppIcon.appiconset/`
- Android: Replace images in `android/app/src/main/res/mipmap-*/`

### Change Splash Screen

Consider using `react-native-splash-screen` or `react-native-bootsplash`

### Add Navigation Tabs

Replace NativeStackNavigator with BottomTabNavigator:

```typescript
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

const Tab = createBottomTabNavigator();
```

## Publishing Your Template

If you want to share your customized template:

1. Clean the project:

```bash
rm -rf node_modules ios/Pods ios/build android/build
```

2. Update README.md with your specific instructions
3. Create a `.github/` folder with template config
4. Push to GitHub and enable "Template repository" in settings

## Getting Help

- Check the main [README.md](README.md) for feature documentation
- See [QUICKSTART.md](QUICKSTART.md) for common commands
- Open an issue on GitHub for template-specific questions

## Credits

This template includes:

- React Native 0.82.1
- Redux Toolkit for state management
- React Navigation for routing
- i18next for localization
- TypeScript for type safety

---

Happy building! 🚀
