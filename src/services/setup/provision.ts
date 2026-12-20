import type { Guild } from 'discord.js';
import { findGuild } from '@/database';
import { ensureBoard, postBoardDeck } from './board';
import { ensureCategory } from './category';
import { ensureGate } from './gate';

export async function provisionGuild(guild: Guild) {
    const saved = findGuild(guild.id);
    const category = await ensureCategory(guild, saved?.categoryId);
    const gate = await ensureGate(guild, category, saved?.gateId);
    const board = await ensureBoard(guild, category, saved?.boardId);
    await postBoardDeck(guild, board, saved?.boardMessageId);
    return gate;
}
