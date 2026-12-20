import { MessageFlags, type ModalSubmitInteraction } from 'discord.js';
import { readModalId } from '@/config/ids';
import { findGuild } from '@/database';
import { modalValue } from '@/messages';
import { playAction } from '@/services/actions';
import { isModalAction, type Lang } from '@/types';
import { refuse } from '../shared/refuse';

export async function runRoomModal(interaction: ModalSubmitInteraction<'cached'>, lang: Lang) {
    const action = readModalId(interaction.customId);
    if (!action || !isModalAction(action)) return;

    const inside = interaction.member.voice.channelId;
    const board = findGuild(interaction.guildId)?.boardId;
    if (!inside || (interaction.channelId !== inside && interaction.channelId !== board)) {
        return refuse(interaction, lang, 'wrongPlace');
    }

    await interaction.deferReply({ flags: MessageFlags.Ephemeral });
    return playAction(interaction, action, modalValue(interaction));
}
