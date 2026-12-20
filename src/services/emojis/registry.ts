import { config } from '@/config';
import type { DeckAction } from '@/types';

export type IconName = DeckAction | 'success' | 'error';

interface Emoji {
    id: string;
    name: string;
}

const known = new Map<string, Emoji>();

export const rememberEmoji = (icon: string, emoji: Emoji) => void known.set(icon, emoji);

export const emojiFor = (icon: IconName) => known.get(icon);

export function emojiText(icon: 'success' | 'error') {
    const emoji = known.get(icon);
    return emoji ? `<:${emoji.name}:${emoji.id}>` : config.emojis.fallback[icon];
}
