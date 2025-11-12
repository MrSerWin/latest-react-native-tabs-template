import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Switch,
  ScrollView,
  StatusBar,
} from 'react-native';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../hooks/useTheme';
import { useAppSelector, useAppDispatch } from '../store/hooks';
import { toggleTheme } from '../store/slices/themeSlice';

export const SettingsScreen: React.FC = () => {
  const { t, i18n } = useTranslation();
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const themeMode = useAppSelector(state => state.theme.mode);
  const isDarkMode = themeMode === 'dark';

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
  };

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    scrollView: {
      flex: 1,
    },
    content: {
      padding: theme.spacing.lg,
    },
    title: {
      fontSize: 28,
      fontWeight: 'bold',
      color: theme.colors.text,
      marginBottom: theme.spacing.xl,
    },
    section: {
      backgroundColor: theme.colors.card,
      borderRadius: theme.borderRadius.lg,
      marginBottom: theme.spacing.md,
      overflow: 'hidden',
    },
    sectionTitle: {
      fontSize: 14,
      fontWeight: '600',
      color: theme.colors.textSecondary,
      paddingHorizontal: theme.spacing.md,
      paddingTop: theme.spacing.md,
      paddingBottom: theme.spacing.sm,
      textTransform: 'uppercase',
    },
    settingRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: theme.spacing.md,
      backgroundColor: theme.colors.card,
      borderBottomWidth: 1,
      borderBottomColor: theme.colors.border,
    },
    settingRowLast: {
      borderBottomWidth: 0,
    },
    settingLabel: {
      fontSize: 16,
      color: theme.colors.text,
    },
    languageButton: {
      paddingVertical: theme.spacing.sm,
      paddingHorizontal: theme.spacing.md,
      borderRadius: theme.borderRadius.md,
      backgroundColor: theme.colors.background,
      marginLeft: theme.spacing.sm,
    },
    languageButtonActive: {
      backgroundColor: theme.colors.primary,
    },
    languageButtonText: {
      color: theme.colors.text,
      fontSize: 14,
      fontWeight: '600',
    },
    languageButtonTextActive: {
      color: theme.colors.buttonText,
    },
    languageContainer: {
      flexDirection: 'row',
    },
    versionText: {
      color: theme.colors.textSecondary,
      fontSize: 14,
    },
  });

  return (
    <View style={styles.container}>
      <StatusBar
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
        backgroundColor={theme.colors.background}
      />
      <ScrollView style={styles.scrollView}>
        <View style={styles.content}>
          <Text style={styles.title}>{t('settings.title')}</Text>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>{t('settings.theme')}</Text>
            <View style={[styles.settingRow, styles.settingRowLast]}>
              <Text style={styles.settingLabel}>{t('settings.darkMode')}</Text>
              <Switch
                value={isDarkMode}
                onValueChange={() => dispatch(toggleTheme())}
                trackColor={{
                  false: theme.colors.border,
                  true: theme.colors.primary,
                }}
                thumbColor={theme.colors.buttonText}
              />
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>{t('settings.language')}</Text>
            <View style={[styles.settingRow, styles.settingRowLast]}>
              <Text style={styles.settingLabel}>{t('settings.language')}</Text>
              <View style={styles.languageContainer}>
                <TouchableOpacity
                  style={[
                    styles.languageButton,
                    i18n.language === 'en' && styles.languageButtonActive,
                  ]}
                  onPress={() => changeLanguage('en')}
                >
                  <Text
                    style={[
                      styles.languageButtonText,
                      i18n.language === 'en' && styles.languageButtonTextActive,
                    ]}
                  >
                    EN
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[
                    styles.languageButton,
                    i18n.language === 'es' && styles.languageButtonActive,
                  ]}
                  onPress={() => changeLanguage('es')}
                >
                  <Text
                    style={[
                      styles.languageButtonText,
                      i18n.language === 'es' && styles.languageButtonTextActive,
                    ]}
                  >
                    ES
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>{t('settings.about')}</Text>
            <View style={[styles.settingRow, styles.settingRowLast]}>
              <Text style={styles.settingLabel}>{t('settings.version')}</Text>
              <Text style={styles.versionText}>1.0.0</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};
