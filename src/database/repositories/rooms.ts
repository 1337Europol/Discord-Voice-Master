import type { Room } from '@/types';
import { database } from '../connection';

const select = 'SELECT id, guild_id AS guildId, boss_id AS bossId, deck_id AS deckId FROM rooms';

export const findRoom = (guildId: string, id: string) => database()
    .query<Room, [string, string]>(`${select} WHERE id = ? AND guild_id = ?`)
    .get(id, guildId) ?? undefined;

export const findRoomByBoss = (guildId: string, bossId: string) => database()
    .query<Room, [string, string]>(`${select} WHERE guild_id = ? AND boss_id = ? LIMIT 1`)
    .get(guildId, bossId) ?? undefined;

export const listRooms = (guildId: string) => database()
    .query<Room, [string]>(`${select} WHERE guild_id = ?`)
    .all(guildId);

export const countRooms = () => database()
    .query<{ total: number }, []>('SELECT COUNT(*) AS total FROM rooms')
    .get()!.total;

export const saveRoom = (room: Room) => database()
    .query('INSERT OR REPLACE INTO rooms (id, guild_id, boss_id, deck_id) VALUES (?, ?, ?, ?)')
    .run(room.id, room.guildId, room.bossId, room.deckId);

export const setRoomBoss = (id: string, bossId: string) => database()
    .query('UPDATE rooms SET boss_id = ? WHERE id = ?')
    .run(bossId, id);

export const setRoomDeck = (id: string, deckId: string) => database()
    .query('UPDATE rooms SET deck_id = ? WHERE id = ?')
    .run(deckId, id);

export const removeRoom = (id: string) => database()
    .query('DELETE FROM rooms WHERE id = ?')
    .run(id);

export function purgeGuild(guildId: string) {
    const db = database();
    db.transaction(() => {
        db.query('DELETE FROM rooms WHERE guild_id = ?').run(guildId);
        db.query('DELETE FROM member_langs WHERE guild_id = ?').run(guildId);
        db.query('DELETE FROM guilds WHERE id = ?').run(guildId);
    })();
}
