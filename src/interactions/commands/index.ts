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
import type { Lang } from '@/types';
import { runSetup } from './setup';
import { runVoice } from './voice';
import { runCredits } from './credits';

export { runContextMenu } from './contextMenu';

export function runSlash(interaction: ChatInputCommandInteraction<'cached'>, lang: Lang) {
    if (interaction.commandName === 'setup') return runSetup(interaction, lang);
    if (interaction.commandName === 'voice') return runVoice(interaction, lang);
    if (interaction.commandName === 'credits') return runCredits(interaction, lang);
}
