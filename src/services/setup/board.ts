import { ChannelType, PermissionFlagsBits as P, type CategoryChannel, type Guild, type TextChannel } from 'discord.js';
import { config } from '@/config';
import { guildLang, patchGuild } from '@/database';
import { deck, publicMessage } from '@/messages';

export async function ensureBoard(guild: Guild, category: CategoryChannel, savedId?: string | null) {
    const found = savedId ? guild.channels.cache.get(savedId) : undefined;
    const board = found?.type === ChannelType.GuildText
        ? found
        : await guild.channels.create({
            name: config.names.board,
            type: ChannelType.GuildText,
            parent: category.id,
            permissionOverwrites: [
                { id: guild.roles.everyone.id, deny: [P.SendMessages] },
                { id: guild.client.user.id, allow: [P.ViewChannel, P.SendMessages] }
            ]
        });
    patchGuild(guild.id, { boardId: board.id });
    return board;
}

export async function postBoardDeck(guild: Guild, board: TextChannel, oldMessageId?: string | null) {
    if (oldMessageId) await board.messages.delete(oldMessageId).catch(() => null);
    const sent = await board.send(publicMessage(deck(guildLang(guild.id))));
    patchGuild(guild.id, { boardMessageId: sent.id });
}
