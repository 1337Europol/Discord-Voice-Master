import { PermissionFlagsBits as P, type VoiceBasedChannel } from 'discord.js';
import { listRooms } from '@/database';
import type { ActionContext } from '../context';

export function visibleRooms(ctx: ActionContext) {
    const { guild, member, interaction } = ctx;
    const ids = listRooms(guild.id).map((room) => room.id);
    const current = [interaction.channelId, member.voice.channelId].find((id) => id && ids.includes(id));
    return (current ? [current] : ids)
        .map((id) => guild.channels.cache.get(id))
        .filter((channel): channel is VoiceBasedChannel => channel?.isVoiceBased() ?? false)
        .filter((channel) => channel.permissionsFor(member).has(P.ViewChannel));
}
