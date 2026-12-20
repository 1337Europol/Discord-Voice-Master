import { MessageFlags, type UserContextMenuCommandInteraction } from 'discord.js';
import { contextActions } from '@/commands';
import { playAction } from '@/services/actions';

export async function runContextMenu(interaction: UserContextMenuCommandInteraction<'cached'>) {
    if (!Object.hasOwn(contextActions, interaction.commandName)) return;
    await interaction.deferReply({ flags: MessageFlags.Ephemeral });
    return playAction(interaction, contextActions[interaction.commandName]!.action, interaction.targetId);
}
