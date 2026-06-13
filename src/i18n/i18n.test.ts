/*
 * SPDX-FileCopyrightText: 2020 Stalwart Labs LLC <hello@stalw.art>
 *
 * SPDX-License-Identifier: AGPL-3.0-only OR LicenseRef-SEL
 */

import { describe, expect, it } from 'vitest';
import en from './en.json';
import de from './de.json';
import enSchema from './schema/en.json';
import deSchema from './schema/de.json';
import { getSchemaTranslations, normalizeLocale, resolveLocale } from './index';
import { refineSchemaText } from './schemaTextRefiners';

function flatten(obj: Record<string, unknown>, prefix = ''): string[] {
  return Object.entries(obj).flatMap(([key, value]) => {
    const next = prefix ? `${prefix}.${key}` : key;
    return value && typeof value === 'object' && !Array.isArray(value)
      ? flatten(value as Record<string, unknown>, next)
      : [next];
  });
}

describe('i18n resources', () => {
  it('normalizes supported locales', () => {
    expect(normalizeLocale('de-DE')).toBe('de');
    expect(normalizeLocale('de_DE')).toBe('de');
    expect(normalizeLocale('fr-FR')).toBe('en');
  });

  it('falls back to the browser locale when the preferred locale is unsupported', () => {
    expect(resolveLocale('POSIX', 'de-DE')).toBe('de');
    expect(resolveLocale('', 'de-DE')).toBe('de');
    expect(resolveLocale('en', 'de-DE')).toBe('en');
  });

  it('keeps German UI keys in sync with English', () => {
    expect(flatten(de)).toEqual(flatten(en));
  });

  it('keeps German schema keys in sync with English', () => {
    expect(Object.keys(deSchema).sort()).toEqual(Object.keys(enSchema).sort());
  });

  it('loads German schema translations', () => {
    const translations = getSchemaTranslations('de-DE');
    expect(translations.Accounts).toBeTypeOf('string');
  });

  it('polishes German schema terminology', () => {
    expect(refineSchemaText('de-DE', 'Blob', deSchema.Blob)).toBe('Blob');
    expect(refineSchemaText('de-DE', 'Blob Store', deSchema['Blob Store'])).toBe('Blob Store');
    expect(refineSchemaText('de-DE', 'Principals', deSchema.Principals)).toBe('Verzeichnisobjekte');
    expect(refineSchemaText('de-DE', 'Queued', deSchema.Queued)).toBe('In Warteschlange');
    expect(refineSchemaText('de-DE', 'SPF none', deSchema['SPF none'])).toBe('SPF: kein Ergebnis');
    expect(deSchema.Storage).toBe('Storage');
    expect(deSchema['Asia/Oral']).toBe('Kasachstan (Oral)');
  });

  it('rewrites action and permission labels in idiomatic German', () => {
    expect(refineSchemaText('de-DE', 'Action: Reload: Lookup stores', deSchema['Action: Reload: Lookup stores'])).toBe(
      'Aktion: Neuladen: Lookup Stores',
    );

    expect(refineSchemaText('de-DE', 'JMAP: Create new principals', deSchema['JMAP: Create new principals'])).toBe(
      'JMAP: Neue Verzeichnisobjekte erstellen',
    );

    expect(
      refineSchemaText(
        'de-DE',
        'WebDAV: Manage access control properties on principals',
        deSchema['WebDAV: Manage access control properties on principals'],
      ),
    ).toBe('WebDAV: Zugriffssteuerungseigenschaften für Verzeichnisobjekte verwalten');
  });

  it('keeps curated structured labels intact at runtime', () => {
    expect(
      refineSchemaText('de-DE', 'JMAP: Copy blobs to another account', deSchema['JMAP: Copy blobs to another account']),
    ).toBe('JMAP: Blobs in ein anderes Konto kopieren');

    expect(
      refineSchemaText(
        'de-DE',
        'WebDAV: Retrieve properties of address book entries',
        deSchema['WebDAV: Retrieve properties of address book entries'],
      ),
    ).toBe('WebDAV: Eigenschaften von Adressbucheinträgen abrufen');
  });

  it('does not reintroduce literal translations of technical terms', () => {
    const serialized = JSON.stringify(deSchema);
    for (const mistranslation of [
      'Lichtschutzfaktor',
      'Lagerung',
      'Geschäfte',
      'Hurrikan Electric',
      'Vulkanmotor',
      'POST VON',
      'Domäne',
      'Ratenbegrenzer',
      'Aktualisierungstoken',
    ]) {
      expect(serialized).not.toContain(mistranslation);
    }
  });
});
