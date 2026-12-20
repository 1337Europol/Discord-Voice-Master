/**
 * Europol VoiceMaster, credits
 *
 * © 2026 httpmethod (https://github.com/1337Europol)
 *
 * This file is covered by the project license (see LICENSE).
 * DO NOT remove, edit or hide the developer information below, and keep the
 * /credits command available. Redistributions and forks must keep these
 * credits intact.
 */

import { ButtonBuilder, ButtonStyle } from 'discord.js';
import { credits } from '@/config/credits';
import { t } from '@/i18n';
import type { Lang } from '@/types';
import { box, divider, row, text } from '../parts';

const link = (label: string, url: string) => new ButtonBuilder().setStyle(ButtonStyle.Link).setLabel(label).setURL(url);

export const creditsCard = (lang: Lang) => {
    const developer = `**${credits.developerName}** (<@${credits.developerId}>)`;
    return box()
        .addTextDisplayComponents(text(`## ${t(lang, 'creditsTitle')}\n${t(lang, 'creditsText', { developer })}`))
        .addSeparatorComponents(divider())
        .addActionRowComponents(row().addComponents(
            link(t(lang, 'creditsGithub'), credits.github),
            link(t(lang, 'creditsRepo'), credits.repo)
        ));
};

