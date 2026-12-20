import type { Guild } from 'discord.js';
import { listRooms, removeRoom } from '@/database';
import { resumeGate, sweepRoom } from '@/services/rooms';
import { reportError } from '@/utils/log';

export async function restoreGuild(guild: Guild) {
    for (const room of listRooms(guild.id)) {
        const channel = guild.channels.cache.get(room.id);
        if (channel?.isVoiceBased()) await sweepRoom(channel).catch(reportError('restore'));
        else removeRoom(room.id);
    }
    await resumeGate(guild).catch(reportError('restore'));
}
