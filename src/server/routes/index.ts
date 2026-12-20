import type { Client } from 'discord.js';
import { healthRoute } from './health';
import { statsRoute } from './stats';

export const buildRoutes = (client: Client): Record<string, () => Response> => ({
    '/api/health': healthRoute(client),
    '/api/stats': statsRoute(client)
});
