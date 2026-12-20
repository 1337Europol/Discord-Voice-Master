import type { Client } from 'discord.js';
import { countRooms } from '@/database';

export const statsRoute = (client: Client) => () =>
    Response.json({ guilds: client.guilds.cache.size, channels: countRooms() });
