import type { RepliableInteraction } from 'discord.js';
import { findRoom } from '@/database';
import { isBoss } from '@/services/permissions';
import { isMemberAction } from '@/types';
import { claimRoom } from './access/claim';
import { isToggle, toggleAccess } from './access/toggle';
import { openContext, type RoomContext } from './context';
import { showInfo } from './info/show';
import { manageMembers } from './members/manage';
import { launchActivity } from './settings/activity';
import { changeLimit } from './settings/limit';
import { renameRoom } from './settings/rename';

export async function playAction(interaction: RepliableInteraction<'cached'>, action: string, value?: string) {
    const ctx = openContext(interaction);
    if (action === 'info') return showInfo(ctx, value);

    const channel = ctx.member.voice.channel;
    const room = channel ? findRoom(ctx.guild.id, channel.id) : undefined;
    if (!channel || !room) return ctx.fail('noVoice');

    const scoped: RoomContext = { ...ctx, channel, room };
    if (action === 'claim') return claimRoom(scoped);
    if (!isBoss(room, ctx.member.id)) return ctx.fail('notOwner');

    if (isToggle(action)) return toggleAccess(scoped, action);
    if (action === 'increase' || action === 'decrease' || action === 'limit') return changeLimit(scoped, action, value);
    if (action === 'rename') return renameRoom(scoped, value);
    if (action === 'activity') return launchActivity(scoped, value);
    if (isMemberAction(action)) return manageMembers(scoped, action, value);
    return ctx.fail('error');
}
