import { config } from '@/config';
import type { Key } from '@/i18n';
import { memberMenu } from '@/messages';
import type { MemberAction } from '@/types';
import type { RoomContext } from '../context';
import { applyTo } from './apply';

const entries: Record<MemberAction, { prompt: Key; done: Key; empty: Key }> = {
    disconnect: { prompt: 'pickMember', done: 'disconnected', empty: 'notInChannel' },
    permit: { prompt: 'pickPermit', done: 'permitted', empty: 'error' },
    unpermit: { prompt: 'pickUnpermit', done: 'unpermitted', empty: 'notPermitted' },
    blacklist: { prompt: 'pickBlacklist', done: 'blacklisted', empty: 'error' },
    unblacklist: { prompt: 'pickUnblacklist', done: 'unblacklisted', empty: 'notBlacklisted' }
};

const snowflake = /^\d{17,20}$/;

export async function manageMembers(ctx: RoomContext, action: MemberAction, value?: string) {
    const entry = entries[action];
    if (!value) return ctx.reply(entry.prompt, {}, true, memberMenu(action));

    const botId = ctx.guild.client.user.id;
    const targets = [...new Set(value.split(','))]
        .filter((id) => snowflake.test(id) && id !== ctx.member.id && id !== botId)
        .slice(0, config.limits.maxTargets);
    if (!targets.length) return ctx.fail('self');

    const touched: string[] = [];
    for (const id of targets) {
        if (await applyTo(ctx, action, id)) touched.push(`<@${id}>`);
    }
    if (!touched.length) return ctx.fail(entry.empty);
    return ctx.reply(entry.done, { value: touched.join(', ') });
}
