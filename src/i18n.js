import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import enTranslations from '../public/Locales/en/translate.js';
import ruTranslations from '../public/Locales/ru/translate.js';

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    fallbackLng: 'en',
    debug: true,

    interpolation: {
      escapeValue: false,
    },

    resources: {
      en: {
        translation: enTranslations.translation,
      },
      ru: {
        translation: ruTranslations.translation,
      },
    },
  });

export default i18n;