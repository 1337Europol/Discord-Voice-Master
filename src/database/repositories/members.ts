import type { Lang } from '@/types';
import { database } from '../connection';
import { guildLang } from './guilds';

export const findMemberLang = (guildId: string, userId: string) => database()
    .query<{ lang: Lang }, [string, string]>('SELECT lang FROM member_langs WHERE guild_id = ? AND user_id = ?')
    .get(guildId, userId)?.lang;

export const saveMemberLang = (guildId: string, userId: string, lang: Lang) => database()
    .query(`
        INSERT INTO member_langs (guild_id, user_id, lang) VALUES (?, ?, ?)
        ON CONFLICT (guild_id, user_id) DO UPDATE SET lang = excluded.lang`)
    .run(guildId, userId, lang);

export const resolveLang = (guildId: string, userId: string): Lang => findMemberLang(guildId, userId) ?? guildLang(guildId);
