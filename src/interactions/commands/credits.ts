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

import type { ChatInputCommandInteraction } from 'discord.js';
import { creditsCard, privateMessage } from '@/messages';
import type { Lang } from '@/types';

export const runCredits = (interaction: ChatInputCommandInteraction<'cached'>, lang: Lang) =>
    interaction.reply(privateMessage(creditsCard(lang)));