import { ButtonBuilder, ButtonStyle } from 'discord.js';
import { deckId } from '@/config/ids';
import { t, type Key } from '@/i18n';
import { emojiFor } from '@/services/emojis/registry';
import { deckGroups, type DeckGroup, type Lang } from '@/types';
import { row } from '../parts';

const titles: Record<DeckGroup, Key> = { access: 'groupAccess', members: 'groupMembers', channel: 'groupChannel' };

export const deckSections = (lang: Lang) => deckGroups.map((group) => ({
    title: t(lang, titles[group.name]),
    row: row().addComponents(group.actions.map((action) => {
        const button = new ButtonBuilder()
            .setCustomId(deckId(action))
            .setLabel(t(lang, action))
            .setStyle(ButtonStyle.Secondary);
        const emoji = emojiFor(action);
        return emoji ? button.setEmoji(emoji) : button;
    }))
}));
