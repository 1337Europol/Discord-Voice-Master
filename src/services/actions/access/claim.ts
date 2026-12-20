import { setRoomBoss } from '@/database';
import { bossPermissions, isBoss } from '@/services/permissions';
import { refreshDeck } from '@/services/rooms';
import type { RoomContext } from '../context';

export async function claimRoom(ctx: RoomContext) {
    const { channel, room, member, guild } = ctx;
    if (isBoss(room, member.id)) return ctx.fail('alreadyOwner');

    const europolBoss = room.bossId;
    if (guild.voiceStates.cache.get(europolBoss)?.channelId === channel.id) return ctx.fail('ownerPresent');

    await channel.permissionOverwrites.delete(europolBoss);
    await channel.permissionOverwrites.edit(member, bossPermissions);
    setRoomBoss(room.id, member.id);
    await refreshDeck(channel, member.id);
    return ctx.reply('claimed');
}
