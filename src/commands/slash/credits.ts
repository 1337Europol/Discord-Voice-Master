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

import { SlashCommandBuilder } from 'discord.js';

export const creditsCommand = new SlashCommandBuilder()
    .setName('credits')
    .setDescription('Show who made this bot')
    .setDescriptionLocalizations({ fr: 'Affiche qui a créé ce bot' });