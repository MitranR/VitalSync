import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// Placeholder translations for Phase 1
const resources = {
  en: {
    translation: {
      welcome: 'Welcome to VitalSync',
      symptom_checker: 'Symptom Checker',
      clinic_finder: 'Find Clinic',
      prescription_explainer: 'Scan Prescription',
    },
  },
  hi: {
    translation: {
      welcome: 'VitalSync में आपका स्वागत है',
      symptom_checker: 'लक्षण जांचक',
      clinic_finder: 'क्लिनिक खोजें',
      prescription_explainer: 'पर्चे स्कैन करें',
    },
  },
  ta: {
    translation: {
      welcome: 'VitalSync-க்கு வருக',
      symptom_checker: 'அறிகுறி சரிபார்ப்பு',
      clinic_finder: 'மருத்துவமனை கண்டுபிடி',
      prescription_explainer: 'மருந்து சீட்டை ஸ்கேன் செய்',
    },
  },
  te: {
    translation: {
      welcome: 'VitalSync కి స్వాగతం',
      symptom_checker: 'లక్షణాల తనిఖీ',
      clinic_finder: 'క్లినిక్ కనుగొనండి',
      prescription_explainer: 'ప్రిస్క్రిప్షన్ స్కాన్ చేయండి',
    },
  },
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en', // default language
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false, // react already safes from xss
    },
  });

export default i18n;
