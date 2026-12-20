import type { Client } from 'discord.js';

export const healthRoute = (client: Client) => () =>
    Response.json({ online: client.isReady(), ping: client.ws.ping });
