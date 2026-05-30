# Localization

The admin UI now supports two translation layers:

1. `en.json`, `de.json`, ... for React UI copy rendered with `i18next`
2. `schema/en.json`, `schema/de.json`, ... for labels coming from `/api/schema`

To add a new language:

1. Add the UI catalog as `src/i18n/<locale>.json`
2. Add the schema catalog as `src/i18n/schema/<locale>.json`
3. Register both files in `src/i18n/index.ts`
4. Run `npm test`, `npm run typecheck`, and `npm run build`

Notes:

- `normalizeLocale()` maps variants like `de-DE` or `pt_BR` to the configured base locale.
- `localizeSchema()` translates server-provided schema labels client-side, which keeps routes and schema payloads stable while still allowing localized navigation, forms, lists, dashboards, and search.
- Keep the English catalogs as the source of truth. Tests verify that other locales keep the same UI keys and schema keys.
- Preserve protocol names, product names, identifiers, region codes, and IANA timezone IDs exactly. Translate explanatory copy, but do not translate values such as `SPF`, `MAIL FROM`, `Store`, `Storage`, `eu-central-1`, or `Europe/Berlin`.
- Add locale-specific terminology safeguards to `schemaTextRefiners.ts` only when a machine-generated schema catalog needs cleanup beyond direct catalog corrections.
