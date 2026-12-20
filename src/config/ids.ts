import { isLang, type Lang } from '@/types';

const deckPrefix = 'vc:';
const modalPrefix = 'modal:';
const langPrefix = 'lang:';

export const deckId = (action: string) => `${deckPrefix}${action}`;
export const modalId = (action: string) => `${modalPrefix}${action}`;
export const langId = (lang: Lang, userId: string) => `${langPrefix}${lang}:${userId}`;

export const readDeckId = (id: string) => id.startsWith(deckPrefix) ? id.slice(deckPrefix.length) : undefined;
export const readModalId = (id: string) => id.startsWith(modalPrefix) ? id.slice(modalPrefix.length) : undefined;

export function readLangId(id: string) {
    if (!id.startsWith(langPrefix)) return undefined;
    const [lang, userId] = id.slice(langPrefix.length).split(':');
    return isLang(lang) && userId ? { lang, userId } : undefined;
}
