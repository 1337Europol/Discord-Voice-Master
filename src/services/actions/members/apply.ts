import { OverwriteType, PermissionFlagsBits as P } from 'discord.js';
import type { MemberAction } from '@/types';
import type { RoomContext } from '../context';

export async function applyTo(ctx: RoomContext, action: MemberAction, id: string) {
    const { channel, guild } = ctx;
    const overwrite = channel.permissionOverwrites.cache.get(id);
    const inside = guild.voiceStates.cache.get(id)?.channelId === channel.id;
    const kick = () => guild.voiceStates.cache.get(id)?.disconnect();
    const everyoneDenies = (flag: bigint) => channel.permissionOverwrites.cache.get(guild.roles.everyone.id)?.deny.has(flag) ?? false;

    if (action === 'unblacklist') {
        if (!overwrite?.deny.has(P.Connect)) return false;
        await channel.permissionOverwrites.delete(id);
        return true;
    }
    if (action === 'unpermit') {
        if (!overwrite?.allow.has(P.ViewChannel)) return false;
        await channel.permissionOverwrites.delete(id);
        if (inside && (everyoneDenies(P.ViewChannel) || everyoneDenies(P.Connect))) await kick();
        return true;
    }
    if (action === 'disconnect') {
        if (inside) await kick();
        return inside;
    }

    const allowed = action === 'permit';
    await channel.permissionOverwrites.edit(id, { ViewChannel: allowed, Connect: allowed }, { type: OverwriteType.Member });
    if (!allowed && inside) await kick();
    return true;
}
