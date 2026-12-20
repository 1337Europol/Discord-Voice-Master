import { ChannelType, type CategoryChannel, type Guild } from 'discord.js';
import { config } from '@/config';
import { patchGuild } from '@/database';

export async function ensureGate(guild: Guild, category: CategoryChannel, savedId?: string | null) {
    const found = savedId ? guild.channels.cache.get(savedId) : undefined;
    const gate = found?.type === ChannelType.GuildVoice
        ? found
        : await guild.channels.create({ name: config.names.gate, type: ChannelType.GuildVoice, parent: category.id });
    patchGuild(guild.id, { gateId: gate.id });
    return gate;
}
