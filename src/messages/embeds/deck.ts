import { t } from '@/i18n';
import type { Lang } from '@/types';
import { deckSections } from '../buttons/deck';
import { box, divider, text } from '../parts';

export function deck(lang: Lang) {
    const container = box()
        .addTextDisplayComponents(text(`## ${t(lang, 'title')}\n${t(lang, 'intro')}`))
        .addSeparatorComponents(divider());

    for (const section of deckSections(lang)) {
        container.addTextDisplayComponents(text(`-# ${section.title}`)).addActionRowComponents(section.row);
    }

    return container
        .addSeparatorComponents(divider())
        .addTextDisplayComponents(text(`-# ${t(lang, 'ownerHint')}`));
}
