import type { DMChannel, NonThreadGuildBasedChannel } from 'discord.js';
import { removeRoom } from '@/database';

export function onChannelDelete(channel: DMChannel | NonThreadGuildBasedChannel) {
    if (!channel.isDMBased()) removeRoom(channel.id);
}
