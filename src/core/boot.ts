import { createClient } from '@/client';
import { loadEnv } from '@/config/env';
import { closeDatabase, openDatabase } from '@/database';
import { wireEvents } from '@/events';
import { startApi } from '@/server';
import { log } from '@/utils/log';
import { armGuards } from './guard';

export async function startEuropol() {
    const env = loadEnv();
    openDatabase(env.databasePath);

    const client = createClient();
    wireEvents(client);

    let api: ReturnType<typeof startApi> | undefined;
    try {
        api = startApi(client, env);
    } catch (error) {
        log.error('api', error);
    }

    armGuards(async () => {
        await api?.stop();
        await client.destroy();
        closeDatabase();
    });

    await client.login(env.token);
}
