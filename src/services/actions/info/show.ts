import { PermissionFlagsBits as P } from 'discord.js';
import { findRoom } from '@/database';
import { t } from '@/i18n';
import { channelMenu } from '@/messages';
import { countInside } from '@/services/rooms';
import type { ActionContext } from '../context';
import { visibleRooms } from './visible';

export async function showInfo(ctx: ActionContext, value?: string) {
    const { guild, lang } = ctx;
    const rooms = visibleRooms(ctx);
    const picked = value ? rooms.find((channel) => channel.id === value) : rooms.length === 1 ? rooms[0] : undefined;

    if (!picked) {
        if (!rooms.length) return ctx.fail('noChannel');
        return ctx.reply('pickChannel', {}, true, channelMenu(rooms));
    }

    const record = findRoom(guild.id, picked.id);
    if (!record) return ctx.fail('noChannel');

    const hidden = (flag: bigint) => picked.permissionOverwrites.cache.get(guild.roles.everyone.id)?.deny.has(flag) ?? false;
    return ctx.reply('infoText', {
        name: picked.name,
        owner: `<@${record.bossId}>`,
        count: countInside(picked),
        max: picked.userLimit || t(lang, 'unlimited'),
        locked: t(lang, hidden(P.Connect) ? 'yes' : 'no'),
        hidden: t(lang, hidden(P.ViewChannel) ? 'yes' : 'no')
    });
}
