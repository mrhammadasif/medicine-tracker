import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import { getLocales } from "expo-localization";

import en from "./locales/en.json";
import ur from "./locales/ur.json";

// Detect the user's preferred language from the device
const deviceLanguage = getLocales()[0]?.languageCode ?? "en";

/**
 * Supported languages — add new languages here.
 * 1. Create a new JSON file in ./locales/
 * 2. Import it above
 * 3. Add it to the resources object below
 */
const resources = {
  en: { translation: en },
  ur: { translation: ur },
};

i18n.use(initReactI18next).init({
  resources,
  lng: deviceLanguage,
  fallbackLng: "en",
  interpolation: {
    escapeValue: false, // React already handles escaping
  },
  // Set to true if you want to see missing key warnings in dev
  debug: __DEV__,
});

export default i18n;

/**
 * Supported language list — useful for language picker UIs.
 */
export const supportedLanguages = [
  { code: "en", label: "English", nativeLabel: "English" },
  { code: "ur", label: "Urdu", nativeLabel: "اردو" },
] as const;

export type SupportedLanguage = (typeof supportedLanguages)[number]["code"];
