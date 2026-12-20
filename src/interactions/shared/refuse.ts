import type { RepliableInteraction } from 'discord.js';
import type { Key } from '@/i18n';
import { t } from '@/i18n';
import { notice, privateMessage } from '@/messages';
import type { Lang } from '@/types';

export const refuse = (interaction: RepliableInteraction<'cached'>, lang: Lang, key: Key) =>
    interaction.reply(privateMessage(notice(t(lang, key), false)));
