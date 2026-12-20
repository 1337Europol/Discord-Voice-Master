import { join } from 'node:path';

export interface Env {
    token: string;
    port: number;
    apiToken: string | undefined;
    databasePath: string;
}

const read = (name: string) => process.env[name]?.trim() || undefined;

export function loadEnv(): Env {
    const token = read('DISCORD_TOKEN');
    if (!token) throw new Error('DISCORD_TOKEN is missing. Copy .env.example to .env and fill it in.');

    const port = Number(read('API_PORT') ?? 3000);
    if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('API_PORT must be a valid port number.');

    return {
        token,
        port,
        apiToken: read('API_TOKEN'),
        databasePath: read('DATABASE_PATH') ?? join(import.meta.dir, '..', '..', 'data', 'europol.db')
    };
}
