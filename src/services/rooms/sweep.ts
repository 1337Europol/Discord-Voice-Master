import { DiscordAPIError, RESTJSONErrorCodes, type VoiceBasedChannel } from 'discord.js';
import { findRoom, removeRoom } from '@/database';
import { isEmpty } from './inside';

const closing = new Set<string>();

const isMissing = (error: unknown) => error instanceof DiscordAPIError && error.code === RESTJSONErrorCodes.UnknownChannel;

export async function sweepRoom(channel: VoiceBasedChannel) {
    if (closing.has(channel.id) || !findRoom(channel.guild.id, channel.id) || !isEmpty(channel)) return;
    closing.add(channel.id);
    try {
        await channel.delete();
    } catch (error) {
        if (!isMissing(error)) throw error;
    } finally {
        closing.delete(channel.id);
    }
    removeRoom(channel.id);
}
