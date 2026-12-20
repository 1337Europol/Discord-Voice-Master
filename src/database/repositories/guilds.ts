import { config } from '@/config';
import type { GuildPatch, GuildRow, Lang } from '@/types';
import { database } from '../connection';

const columns = {
    lang: 'lang',
    categoryId: 'category_id',
    gateId: 'gate_id',
    boardId: 'board_id',
    boardMessageId: 'board_message_id'
} as const;

export const findGuild = (id: string) => database()
    .query<GuildRow, [string]>(`
        SELECT id, lang, category_id AS categoryId, gate_id AS gateId, board_id AS boardId, board_message_id AS boardMessageId
        FROM guilds WHERE id = ?`)
    .get(id) ?? undefined;

export const findGateId = (id: string) => database()
    .query<{ gateId: string | null }, [string]>('SELECT gate_id AS gateId FROM guilds WHERE id = ?')
    .get(id)?.gateId ?? undefined;

export function patchGuild(id: string, patch: GuildPatch) {
    const entries = Object.entries(patch).filter(([key]) => Object.hasOwn(columns, key)) as [keyof typeof columns, string | null][];
    if (!entries.length) return;
    const names = entries.map(([key]) => columns[key]);
    database()
        .query(`
            INSERT INTO guilds (id, ${names.join(', ')}) VALUES (?, ${names.map(() => '?').join(', ')})
            ON CONFLICT (id) DO UPDATE SET ${names.map((name) => `${name} = excluded.${name}`).join(', ')}`)
        .run(id, ...entries.map(([, value]) => value));
}

export const guildLang = (id: string): Lang => findGuild(id)?.lang ?? config.defaultLang;
