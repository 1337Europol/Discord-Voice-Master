export const initial = `
    CREATE TABLE guilds (
        id TEXT PRIMARY KEY,
        lang TEXT CHECK (lang IN ('fr', 'en')),
        category_id TEXT,
        gate_id TEXT,
        board_id TEXT,
        board_message_id TEXT
    ) WITHOUT ROWID;
    CREATE TABLE member_langs (
        guild_id TEXT NOT NULL,
        user_id TEXT NOT NULL,
        lang TEXT NOT NULL CHECK (lang IN ('fr', 'en')),
        PRIMARY KEY (guild_id, user_id)
    ) WITHOUT ROWID;
    CREATE TABLE rooms (
        id TEXT PRIMARY KEY,
        guild_id TEXT NOT NULL,
        boss_id TEXT NOT NULL,
        deck_id TEXT
    ) WITHOUT ROWID;
    CREATE INDEX rooms_by_guild ON rooms (guild_id, boss_id);
`;
