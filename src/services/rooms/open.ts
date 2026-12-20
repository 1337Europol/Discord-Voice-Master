import { ChannelType, type VoiceState } from 'discord.js';
import { config } from '@/config';
import { findRoomByBoss, removeRoom, saveRoom } from '@/database';
import { roomOverwrites } from '@/services/permissions';
import { createCooldown } from '@/utils/cooldown';
import { postDeck } from './deck';
import { sweepRoom } from './sweep';

const opening = new Set<string>();
const openCooldown = createCooldown(config.limits.openCooldownMs);

export async function openRoom(state: VoiceState) {
    const { guild, member, channel: gate } = state;
    if (!member || !gate) return;

    const key = `${guild.id}:${member.id}`;
    if (opening.has(key)) return;
    opening.add(key);
    try {
        const owned = findRoomByBoss(guild.id, member.id);
        const existing = owned && guild.channels.cache.get(owned.id);
        if (existing?.isVoiceBased()) {
            await member.voice.setChannel(existing);
            return;
        }
        if (owned) removeRoom(owned.id);
        if (openCooldown.blocked(key)) return;

        const parent = gate.parent;
        const channel = await guild.channels.create({
            name: config.names.room(member.displayName).slice(0, config.limits.roomNameLength),
            type: ChannelType.GuildVoice,
            parent,
            permissionOverwrites: roomOverwrites(parent, guild.client.user.id, member.id)
        });
        saveRoom({ id: channel.id, guildId: guild.id, bossId: member.id, deckId: null });

        try {
            await member.voice.setChannel(channel);
        } catch (error) {
            await sweepRoom(channel);
            throw error;
        }
        await postDeck(channel, member.id);
    } finally {
        opening.delete(key);
    }
}
