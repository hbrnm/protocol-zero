import en from './en.json';
import ro from './ro.json';
import type { Locale } from '../types/storage';

export type TranslationDictionary = typeof ro;

export const DICTIONARIES: Record<Locale, TranslationDictionary> = {
  ro,
  en,
};

export function getDictionary(locale: Locale): TranslationDictionary {
  return DICTIONARIES[locale];
}
