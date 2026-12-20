import type { VoiceBasedChannel } from 'discord.js';
import { findMemberLang, findRoom, resolveLang, setRoomDeck } from '@/database';
import { deck, languagePrompt, publicMessage, replacement } from '@/messages';
import { log, reportError } from '@/utils/log';

export async function refreshDeck(channel: VoiceBasedChannel, userId: string) {
    const room = findRoom(channel.guild.id, channel.id);
    if (!room?.deckId) return;
    const lang = resolveLang(channel.guild.id, userId);
    await channel.messages.edit(room.deckId, replacement(deck(lang)))
        .catch(reportError('deck'));
}

export async function postDeck(channel: VoiceBasedChannel, bossId: string) {
    const { guild } = channel;
    try {
        const sent = await channel.send(publicMessage(deck(resolveLang(guild.id, bossId))));
        setRoomDeck(channel.id, sent.id);
        if (!findMemberLang(guild.id, bossId)) {
            await channel.send({ ...publicMessage(languagePrompt(bossId)), allowedMentions: { users: [bossId] } });
        }
    } catch (error) {
        log.warn('deck', `could not post the control deck in ${channel.id}`, error);
    }
}
