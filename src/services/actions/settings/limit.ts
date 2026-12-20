import { config } from '@/config';
import { t } from '@/i18n';
import type { RoomContext } from '../context';

export type LimitAction = 'increase' | 'decrease' | 'limit';

export async function changeLimit(ctx: RoomContext, action: LimitAction, value?: string) {
    const raw = value ?? '1';
    const amount = /^\d{1,2}$/.test(raw) ? Number(raw) : NaN;
    const floor = action === 'limit' ? 0 : 1;
    if (!Number.isInteger(amount) || amount < floor || amount > config.limits.maxUserLimit) return ctx.fail('badNumber');

    const current = ctx.channel.userLimit;
    const target = action === 'limit'
        ? amount
        : Math.min(config.limits.maxUserLimit, Math.max(0, current + (action === 'increase' ? amount : -amount)));
    await ctx.channel.setUserLimit(target);
    return ctx.reply('limit', { value: target || t(ctx.lang, 'unlimited') });
}
