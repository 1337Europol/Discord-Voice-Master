import type { Interaction } from 'discord.js';
import { findMemberLang } from '@/database';

export function needsLanguage(interaction: Interaction<'cached'>) {
    const asked = interaction.isChatInputCommand() && interaction.commandName === 'language';
    return asked || !findMemberLang(interaction.guildId, interaction.user.id);
}
