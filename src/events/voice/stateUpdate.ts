import type { VoiceState } from 'discord.js';
import { findGateId } from '@/database';
import { openRoom, sweepRoom } from '@/services/rooms';
import { reportError } from '@/utils/log';

export async function onVoiceStateUpdate(before: VoiceState, after: VoiceState) {
    if (before.channelId === after.channelId) return;
    if (before.channel) await sweepRoom(before.channel).catch(reportError('sweep'));
    if (after.channelId && after.channelId === findGateId(after.guild.id)) await openRoom(after);
}
