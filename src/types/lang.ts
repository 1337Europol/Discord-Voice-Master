export const langs = ['fr', 'en'] as const;
export type Lang = (typeof langs)[number];
export const isLang = (value: unknown): value is Lang => langs.includes(value as Lang);
