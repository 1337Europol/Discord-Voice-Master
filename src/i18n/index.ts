import type { Lang, Vars } from '@/types';
import en from './locales/en.json';
import fr from './locales/fr.json';

export type Key = keyof typeof en;

const locales: Record<Lang, Record<Key, string>> = { en, fr };

export const t = (lang: Lang, key: Key, vars: Vars = {}): string =>
    locales[lang][key].replace(/\{(\w+)\}/g, (_, name: string) => String(vars[name] ?? `{${name}}`));
