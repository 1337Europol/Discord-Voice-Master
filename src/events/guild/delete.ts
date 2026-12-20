import type { Guild } from 'discord.js';
import { purgeGuild } from '@/database';
import { log } from '@/utils/log';

export function onGuildDelete(guild: Guild) {
    purgeGuild(guild.id);
    log.info('guild', `left ${guild.id}, stored data removed`);
}
