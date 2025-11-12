/**
 * React Native Starter Template
 * Production-ready template with Redux, theming, and i18n
 */

import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider } from 'react-redux';
import { enableScreens } from 'react-native-screens';
import { store } from './src/store';
import { AppNavigator } from './src/navigation/AppNavigator';
import './src/locales/i18n';

// Enable screens for React Navigation
enableScreens();

function App(): React.JSX.Element {
  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <AppNavigator />
      </SafeAreaProvider>
    </Provider>
  );
}

export default App;
