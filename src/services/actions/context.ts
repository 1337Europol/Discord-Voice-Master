import { type Guild, type GuildMember, type RepliableInteraction, type VoiceBasedChannel } from 'discord.js';
import { resolveLang } from '@/database';
import { t, type Key } from '@/i18n';
import { notice, replacement, type Row } from '@/messages';
import type { Lang, Room, Vars } from '@/types';

export interface ActionContext {
    interaction: RepliableInteraction<'cached'>;
    guild: Guild;
    member: GuildMember;
    lang: Lang;
    reply: (key: Key, vars?: Vars, ok?: boolean, row?: Row) => Promise<unknown>;
    fail: (key: Key) => Promise<unknown>;
}

export interface RoomContext extends ActionContext {
    channel: VoiceBasedChannel;
    room: Room;
}

export function openContext(interaction: RepliableInteraction<'cached'>): ActionContext {
    const { guild, member, user } = interaction;
    const lang = resolveLang(guild.id, user.id);
    const reply = (key: Key, vars: Vars = {}, ok = true, row?: Row) =>
        interaction.editReply(replacement(notice(t(lang, key, vars), ok, row)));
    return { interaction, guild, member, lang, reply, fail: (key) => reply(key, {}, false) };
}
