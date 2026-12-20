import { Client, DefaultWebSocketManagerOptions, GatewayIntentBits } from 'discord.js';
import { config } from '@/config';
import { makeCache } from './cache';
import { buildPresence } from './presence';
import { rest } from './rest';
import { sweepers } from './sweepers';

export function createClient() {
    if (config.presence.mobile) {
        Object.assign(DefaultWebSocketManagerOptions.identifyProperties, { browser: 'Discord iOS' });
    }

    return new Client({
        intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildVoiceStates],
        presence: buildPresence(),
        allowedMentions: { parse: [] },
        makeCache,
        sweepers,
        rest
    });
}
