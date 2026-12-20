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

import { ApplicationIntegrationType, InteractionContextType } from 'discord.js';
import { contextCommands } from './context/user';
import { creditsCommand } from './slash/credits';
import { languageCommand } from './slash/language';
import { setupCommand } from './slash/setup';
import { voiceCommand } from './slash/voice';

export { contextActions } from './context/user';

export const commandPayloads = [voiceCommand, setupCommand, languageCommand, creditsCommand, ...contextCommands].map((command) => command
    .setContexts(InteractionContextType.Guild)
    .setIntegrationTypes(ApplicationIntegrationType.GuildInstall)
    .toJSON());