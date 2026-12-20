import type { Client } from 'discord.js';
import type { Env } from '@/config/env';
import { log } from '@/utils/log';
import { requireToken } from './auth';
import { buildRoutes } from './routes';

export function startApi(client: Client, env: Env) {
    const guarded = requireToken(env.apiToken);
    const routes = Object.fromEntries(Object.entries(buildRoutes(client))
        .map(([path, handler]) => [path, { GET: guarded(handler) }]));

    return Bun.serve({
        hostname: '127.0.0.1',
        port: env.port,
        routes,
        fetch: () => new Response('Not found', { status: 404 }),
        error(error) {
            log.error('api', error);
            return new Response('Internal error', { status: 500 });
        }
    });
}
