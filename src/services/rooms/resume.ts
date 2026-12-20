import type { Guild } from 'discord.js';
import { findGateId } from '@/database';
import { openRoom } from './open';

export async function resumeGate(guild: Guild) {
    const gateId = findGateId(guild.id);
    if (!gateId) return;
    for (const state of guild.voiceStates.cache.values()) {
        if (state.channelId !== gateId) continue;
        if (!state.member) await guild.members.fetch(state.id);
        await openRoom(state);
    }
}
