import type { Lang } from './lang';

export interface Room {
    id: string;
    guildId: string;
    bossId: string;
    deckId: string | null;
}

export interface GuildRow {
    id: string;
    lang: Lang | null;
    categoryId: string | null;
    gateId: string | null;
    boardId: string | null;
    boardMessageId: string | null;
}

export type GuildPatch = Partial<Omit<GuildRow, 'id'>>;
export type Vars = Record<string, string | number>;
