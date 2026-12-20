import { ChannelType, type Guild } from 'discord.js';
import { config } from '@/config';
import { patchGuild } from '@/database';

export async function ensureCategory(guild: Guild, savedId?: string | null) {
    const found = savedId ? guild.channels.cache.get(savedId) : undefined;
    const category = found?.type === ChannelType.GuildCategory
        ? found
        : await guild.channels.create({ name: config.names.category, type: ChannelType.GuildCategory });
    patchGuild(guild.id, { categoryId: category.id });
    return category;
}
