import type { Key } from '@/i18n';
import type { RoomContext } from '../context';

const toggles = {
    lock: [{ Connect: false }, 'locked'],
    unlock: [{ Connect: null }, 'unlocked'],
    ghost: [{ ViewChannel: false }, 'ghosted'],
    reveal: [{ ViewChannel: null }, 'revealed']
} as const satisfies Record<string, readonly [Record<string, boolean | null>, Key]>;

export type ToggleAction = keyof typeof toggles;

export const isToggle = (action: string): action is ToggleAction => Object.hasOwn(toggles, action);

export async function toggleAccess(ctx: RoomContext, action: ToggleAction) {
    const [overwrite, key] = toggles[action];
    await ctx.channel.permissionOverwrites.edit(ctx.guild.roles.everyone, overwrite);
    return ctx.reply(key);
}
