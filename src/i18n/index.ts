/*
 * SPDX-FileCopyrightText: 2020 Stalwart Labs LLC <hello@stalw.art>
 *
 * SPDX-License-Identifier: AGPL-3.0-only OR LicenseRef-SEL
 */

import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from './en.json';
import de from './de.json';
import enSchema from './schema/en.json';
import deSchema from './schema/de.json';

const RTL_LANGUAGES = ['ar', 'he', 'fa', 'ur'];
const UI_RESOURCES = {
  en: { translation: en },
  de: { translation: de },
} as const;

const SCHEMA_RESOURCES = {
  en: enSchema,
  de: deSchema,
} as const;

export type SupportedLocale = keyof typeof UI_RESOURCES;

function getSupportedLocale(locale: string | null | undefined): SupportedLocale | null {
  const normalized = locale?.replace('_', '-').toLowerCase().trim();
  const candidates = [normalized, normalized?.split('-')[0]].filter(Boolean) as string[];

  for (const candidate of candidates) {
    if (candidate in UI_RESOURCES) {
      return candidate as SupportedLocale;
    }
  }

  return null;
}

export function normalizeLocale(locale: string | null | undefined): SupportedLocale {
  return getSupportedLocale(locale) ?? 'en';
}

export function resolveLocale(
  preferredLocale: string | null | undefined,
  fallbackLocale: string | null | undefined = navigator.language,
): SupportedLocale {
  return getSupportedLocale(preferredLocale) ?? getSupportedLocale(fallbackLocale) ?? 'en';
}

i18n.use(initReactI18next).init({
  resources: UI_RESOURCES,
  lng: normalizeLocale(navigator.language),
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
});

export function setLocale(locale: string) {
  const lang = resolveLocale(locale);
  i18n.changeLanguage(lang);
  const isRtl = RTL_LANGUAGES.includes(lang);
  document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
  document.documentElement.lang = lang;
}

export function getSchemaTranslations(locale: string): Record<string, string> {
  const lang = resolveLocale(locale);
  return SCHEMA_RESOURCES[lang] ?? SCHEMA_RESOURCES.en;
}

export default i18n;
