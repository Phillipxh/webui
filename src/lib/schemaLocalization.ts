/*
 * SPDX-FileCopyrightText: 2020 Stalwart Labs LLC <hello@stalw.art>
 *
 * SPDX-License-Identifier: AGPL-3.0-only OR LicenseRef-SEL
 */

import { getSchemaTranslations } from '@/i18n';
import { refineSchemaText } from '@/i18n/schemaTextRefiners';
import type {
  Dashboard,
  Schema,
  LayoutItem,
  LayoutSubItem,
  List,
  Form,
  Fields,
  EnumVariant,
  ObjectType,
  ObjectSchema,
} from '@/types/schema';

function translateText(
  text: string | undefined,
  translations: Record<string, string>,
  locale: string,
): string | undefined {
  if (!text) {
    return text;
  }

  const translated = translations[text] ?? text;
  return refineSchemaText(locale, text, translated);
}

function translateLayoutSubItem(
  item: LayoutSubItem,
  translations: Record<string, string>,
  locale: string,
): LayoutSubItem {
  if (item.type === 'link') {
    return {
      ...item,
      name: translateText(item.name, translations, locale) ?? item.name,
    };
  }

  return {
    ...item,
    name: translateText(item.name, translations, locale) ?? item.name,
    items: item.items.map((sub) => translateLayoutSubItem(sub, translations, locale)),
  };
}

function translateLayoutItem(item: LayoutItem, translations: Record<string, string>, locale: string): LayoutItem {
  if ('link' in item) {
    return {
      link: {
        ...item.link,
        name: translateText(item.link.name, translations, locale) ?? item.link.name,
      },
    };
  }

  return {
    container: {
      ...item.container,
      name: translateText(item.container.name, translations, locale) ?? item.container.name,
      items: item.container.items.map((sub) => translateLayoutSubItem(sub, translations, locale)),
    },
  };
}

function translateFields(fields: Fields, translations: Record<string, string>, locale: string): Fields {
  return {
    ...fields,
    properties: Object.fromEntries(
      Object.entries(fields.properties).map(([name, field]) => [
        name,
        {
          ...field,
          description: translateText(field.description, translations, locale) ?? field.description,
        },
      ]),
    ),
  };
}

function translateForm(form: Form, translations: Record<string, string>, locale: string): Form {
  return {
    ...form,
    title: translateText(form.title, translations, locale),
    subtitle: translateText(form.subtitle, translations, locale),
    sections: form.sections.map((section) => ({
      ...section,
      title: translateText(section.title, translations, locale),
      fields: section.fields.map((field) => ({
        ...field,
        label: translateText(field.label, translations, locale) ?? field.label,
        keyLabel: translateText(field.keyLabel, translations, locale),
        valueLabel: translateText(field.valueLabel, translations, locale),
        placeholder: translateText(field.placeholder, translations, locale),
      })),
    })),
  };
}

function translateList(list: List, translations: Record<string, string>, locale: string): List {
  return {
    ...list,
    title: translateText(list.title, translations, locale) ?? list.title,
    subtitle: translateText(list.subtitle, translations, locale) ?? list.subtitle,
    singularName: translateText(list.singularName, translations, locale) ?? list.singularName,
    pluralName: translateText(list.pluralName, translations, locale) ?? list.pluralName,
    columns: list.columns.map((column) => ({
      ...column,
      label: translateText(column.label, translations, locale) ?? column.label,
    })),
    filters: list.filters?.map((filter) => ({
      ...filter,
      label: translateText(filter.label, translations, locale) ?? filter.label,
    })),
    massActions: list.massActions?.map((action) =>
      'label' in action
        ? {
            ...action,
            label: translateText(action.label, translations, locale) ?? action.label,
          }
        : action,
    ),
    itemActions: list.itemActions?.map((action) =>
      'label' in action
        ? {
            ...action,
            label: translateText(action.label, translations, locale) ?? action.label,
          }
        : action,
    ),
  };
}

function translateEnumVariants(
  variants: EnumVariant[],
  translations: Record<string, string>,
  locale: string,
): EnumVariant[] {
  return variants.map((variant) => ({
    ...variant,
    label: translateText(variant.label, translations, locale) ?? variant.label,
    explanation: translateText(variant.explanation, translations, locale),
  }));
}

function translateDashboard(dashboard: Dashboard, translations: Record<string, string>, locale: string): Dashboard {
  return {
    ...dashboard,
    label: translateText(dashboard.label, translations, locale) ?? dashboard.label,
    cards: dashboard.cards?.map((card) => ({
      ...card,
      title: translateText(card.title, translations, locale) ?? card.title,
      description: translateText(card.description, translations, locale),
    })),
    charts: dashboard.charts?.map((chart) => ({
      ...chart,
      title: translateText(chart.title, translations, locale) ?? chart.title,
      description: translateText(chart.description, translations, locale),
      series: chart.series.map((series) => ({
        ...series,
        label: translateText(series.label, translations, locale) ?? series.label,
      })),
    })),
  };
}

function translateObjectType(objectType: ObjectType, translations: Record<string, string>, locale: string): ObjectType {
  if (objectType.type === 'view') {
    return objectType;
  }

  return {
    ...objectType,
    description: translateText(objectType.description, translations, locale) ?? objectType.description,
  };
}

function translateObjectSchema(
  schema: ObjectSchema,
  translations: Record<string, string>,
  locale: string,
): ObjectSchema {
  if (schema.type === 'single') {
    return schema;
  }

  return {
    ...schema,
    variants: schema.variants.map((variant) => ({
      ...variant,
      label: translateText(variant.label, translations, locale) ?? variant.label,
    })),
  };
}

export function localizeSchema(schema: Schema, locale: string): Schema {
  const translations = getSchemaTranslations(locale);

  return {
    ...schema,
    objects: Object.fromEntries(
      Object.entries(schema.objects).map(([name, objectType]) => [
        name,
        translateObjectType(objectType, translations, locale),
      ]),
    ),
    schemas: Object.fromEntries(
      Object.entries(schema.schemas).map(([name, objectSchema]) => [
        name,
        translateObjectSchema(objectSchema, translations, locale),
      ]),
    ),
    fields: Object.fromEntries(
      Object.entries(schema.fields).map(([name, fields]) => [name, translateFields(fields, translations, locale)]),
    ),
    forms: Object.fromEntries(
      Object.entries(schema.forms).map(([name, form]) => [name, translateForm(form, translations, locale)]),
    ),
    lists: Object.fromEntries(
      Object.entries(schema.lists).map(([name, list]) => [name, translateList(list, translations, locale)]),
    ),
    enums: Object.fromEntries(
      Object.entries(schema.enums).map(([name, variants]) => [
        name,
        translateEnumVariants(variants, translations, locale),
      ]),
    ),
    dashboards: schema.dashboards.map((dashboard) => translateDashboard(dashboard, translations, locale)),
    layouts: schema.layouts.map((layout) => ({
      ...layout,
      items: layout.items.map((item) => translateLayoutItem(item, translations, locale)),
    })),
  };
}

export function localizeSectionName(sectionName: string, locale: string): string {
  return translateText(sectionName, getSchemaTranslations(locale), locale) ?? sectionName;
}
