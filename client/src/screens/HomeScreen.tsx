import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useNavigation } from '@react-navigation/native';
import { theme } from '../../theme';

const FEATURES = [
  {
    route: 'VoiceSymptom',
    icon: '🎙️',
    labelKey: 'symptom_checker',
    hint: 'Navigates to voice based symptom checker',
    color: '#1a73e8',
  },
  {
    route: 'ClinicFinder',
    icon: '📍',
    labelKey: 'clinic_finder',
    hint: 'Find nearby clinics and hospitals',
    color: '#0f9d58',
  },
  {
    route: 'PrescriptionExplainer',
    icon: '💊',
    labelKey: 'prescription_explainer',
    hint: 'Scan and explain medical prescriptions',
    color: '#e37400',
  },
];

export default function HomeScreen() {
  const { t, i18n } = useTranslation();
  const navigation = useNavigation<any>();

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* ── Hero / Logo Section ── */}
      <View style={styles.heroSection}>
        <Image
          source={require('../../assets/logo.png')}
          style={styles.logo}
          resizeMode="contain"
          accessibilityLabel="VitalSync logo"
        />
        <Text style={styles.tagline}>{t('welcome')}</Text>
      </View>

      {/* ── Language Selector ── */}
      <View style={styles.langRow}>
        {[
          { code: 'en', label: 'EN' },
          { code: 'hi', label: 'हिन्दी' },
          { code: 'ta', label: 'தமிழ்' },
          { code: 'te', label: 'తెలుగు' },
        ].map(lang => (
          <TouchableOpacity
            key={lang.code}
            style={[
              styles.langChip,
              i18n.language === lang.code && styles.langChipActive,
            ]}
            onPress={() => changeLanguage(lang.code)}
          >
            <Text
              style={[
                styles.langChipText,
                i18n.language === lang.code && styles.langChipTextActive,
              ]}
            >
              {lang.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* ── Feature Cards ── */}
      <View style={styles.cardGrid}>
        {FEATURES.map(feature => (
          <TouchableOpacity
            key={feature.route}
            style={[styles.card, { borderTopColor: feature.color }]}
            onPress={() => navigation.navigate(feature.route)}
            accessible
            accessibilityLabel={t(feature.labelKey)}
            accessibilityHint={feature.hint}
          >
            <Text style={styles.cardIcon}>{feature.icon}</Text>
            <Text style={styles.cardTitle}>{t(feature.labelKey)}</Text>
            <Text style={[styles.cardArrow, { color: feature.color }]}>→</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.footer}>VitalSync · Health For Bharat</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#f5f7fa',
    alignItems: 'center',
    paddingBottom: 32,
  },

  /* Hero */
  heroSection: {
    width: '100%',
    backgroundColor: '#ffffff',
    alignItems: 'center',
    paddingTop: 36,
    paddingBottom: 24,
    paddingHorizontal: 24,
    borderBottomWidth: 1,
    borderBottomColor: '#e8edf2',
    marginBottom: 8,
  },
  logo: {
    width: 220,
    height: 130,
    marginBottom: 8,
  },
  tagline: {
    fontSize: theme.typography.sizes.body,
    color: theme.colors.textLight,
    letterSpacing: 0.5,
    textAlign: 'center',
  },

  /* Language chips */
  langRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 16,
    paddingHorizontal: 16,
  },
  langChip: {
    paddingVertical: 6,
    paddingHorizontal: 16,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: '#c8d0da',
    backgroundColor: '#fff',
    margin: 4,
  },
  langChipActive: {
    backgroundColor: '#0056b3',
    borderColor: '#0056b3',
  },
  langChipText: {
    fontSize: theme.typography.sizes.body,
    color: '#444',
    fontWeight: '600',
  },
  langChipTextActive: {
    color: '#fff',
  },

  /* Feature cards */
  cardGrid: {
    width: '100%',
    paddingHorizontal: 16,
    gap: 14,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 14,
    borderTopWidth: 4,
    padding: 24,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
    marginBottom: 4,
  },
  cardIcon: {
    fontSize: 32,
    marginRight: 16,
  },
  cardTitle: {
    flex: 1,
    fontSize: theme.typography.sizes.h3,
    fontWeight: '700',
    color: theme.colors.text,
  },
  cardArrow: {
    fontSize: 22,
    fontWeight: '700',
  },

  /* Footer */
  footer: {
    marginTop: 32,
    fontSize: theme.typography.sizes.small,
    color: '#aaa',
    letterSpacing: 1,
  },
});
