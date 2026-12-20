import { config } from '@/config';
import type { RoomContext } from '../context';

export async function renameRoom(ctx: RoomContext, value?: string) {
    const name = (value ?? '').replace(/\s+/g, ' ').trim().slice(0, config.limits.roomNameLength);
    if (!name) return ctx.fail('badName');
    await ctx.channel.setName(name);
    return ctx.reply('renamed', { value: name });
}
