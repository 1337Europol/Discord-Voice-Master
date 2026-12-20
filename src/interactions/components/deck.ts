import { MessageFlags, type AnySelectMenuInteraction, type ButtonInteraction } from 'discord.js';
import { readDeckId } from '@/config/ids';
import { findGuild, findRoom } from '@/database';
import { roomModal } from '@/messages';
import { playAction } from '@/services/actions';
import { isBoss } from '@/services/permissions';
import { isDeckAction, type Lang } from '@/types';
import { refuse } from '../shared/refuse';

export async function runDeckComponent(interaction: ButtonInteraction<'cached'> | AnySelectMenuInteraction<'cached'>, lang: Lang) {
    const action = readDeckId(interaction.customId);
    if (!action || !isDeckAction(action)) return;

    const { guild, user, channelId } = interaction;
    const inside = interaction.member.voice.channelId;
    const allowed = channelId === findGuild(guild.id)?.boardId
        || channelId === inside
        || action === 'info' && Boolean(findRoom(guild.id, channelId));
    if (!allowed) return refuse(interaction, lang, 'wrongPlace');

    if (action === 'rename' || action === 'increase' || action === 'decrease') {
        const room = inside ? findRoom(guild.id, inside) : undefined;
        if (!room) return refuse(interaction, lang, 'noVoice');
        if (!isBoss(room, user.id)) return refuse(interaction, lang, 'notOwner');
        return interaction.showModal(roomModal(lang, action));
    }

    await interaction.deferReply({ flags: MessageFlags.Ephemeral });
    const value = interaction.isAnySelectMenu() ? interaction.values.join(',') : undefined;
    return playAction(interaction, action, value);
}
