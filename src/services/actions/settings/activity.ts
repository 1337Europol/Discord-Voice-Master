import { InviteTargetType } from 'discord.js';
import { config } from '@/config';
import { activityMenu } from '@/messages';
import type { RoomContext } from '../context';

export async function launchActivity(ctx: RoomContext, value?: string) {
    if (!value) return ctx.reply('pickActivity', {}, true, activityMenu());
    if (!Object.values(config.activities).includes(value)) return ctx.fail('error');

    const invite = await ctx.channel.createInvite({
        targetType: InviteTargetType.EmbeddedApplication,
        targetApplication: value,
        maxAge: 3600
    });
    return ctx.reply('activityLink', { value: invite.url });
}
