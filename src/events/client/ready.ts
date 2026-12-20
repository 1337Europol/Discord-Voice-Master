import type { Client } from 'discord.js';
import { buildPresence } from '@/client/presence';
import { commandPayloads } from '@/commands';
import { syncEmojis } from '@/services/emojis/sync';
import { log, reportError } from '@/utils/log';
import { restoreGuild } from './restore';

export async function onReady(client: Client<true>) {
    log.info('ready', `${client.user.tag} is online in ${client.guilds.cache.size} guilds`);
    client.user.setPresence(buildPresence());
    await syncEmojis(client).catch(reportError('emojis'));
    await client.application.commands.set(commandPayloads).catch(reportError('commands'));
    for (const guild of client.guilds.cache.values()) await restoreGuild(guild);
}
