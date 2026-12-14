export const languageOptions = {
  en: { label: 'English', locale: 'en' },
  es: { label: 'Español', locale: 'es-ES' },
  fr: { label: 'Français', locale: 'fr-FR' },
  it: { label: 'Italiano', locale: 'it-IT' },
  de: { label: 'Deutsch', locale: 'de-DE' },
};

export type AppLanguage = keyof typeof languageOptions;

export function isAppLanguage(value: string | null): value is AppLanguage {
  return value !== null && Object.hasOwn(languageOptions, value);
}

export function resolveAppLanguage(locale: string): AppLanguage | undefined {
  const language = locale.split('-')[0].toLowerCase();
  return isAppLanguage(language) ? language : undefined;
}

/** Select the first available browser language, falling back to English. */
export function detectBrowserLanguage(): AppLanguage {
  if (typeof navigator === 'undefined') return 'en';
  const languages = navigator.languages?.length ? navigator.languages : [navigator.language];
  for (const locale of languages) {
    if (!locale) continue;
    const language = resolveAppLanguage(locale);
    if (language) return language;
  }
  return 'en';
}
