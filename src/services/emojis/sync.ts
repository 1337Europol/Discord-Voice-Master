import { readdirSync, readFileSync } from 'node:fs';
import { basename, join } from 'node:path';
import type { Client } from 'discord.js';
import { config } from '@/config';
import { log } from '@/utils/log';
import { rememberEmoji } from './registry';

const folder = join(import.meta.dir, '..', '..', '..', 'assets', 'emojis');

export async function syncEmojis(client: Client<true>) {
    const stored = await client.application.emojis.fetch();
    const byName = new Map([...stored.values()].map((emoji) => [emoji.name, emoji]));

    for (const file of readdirSync(folder).filter((entry) => entry.endsWith('.png'))) {
        const icon = basename(file, '.png');
        const name = `${config.emojis.prefix}${icon}`;
        let emoji = byName.get(name);
        if (!emoji) {
            emoji = await client.application.emojis.create({ attachment: readFileSync(join(folder, file)), name });
            log.info('emojis', `created ${name}`);
        }
        if (emoji.id && emoji.name) rememberEmoji(icon, { id: emoji.id, name: emoji.name });
    }
}
