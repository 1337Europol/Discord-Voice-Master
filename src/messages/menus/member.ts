import { UserSelectMenuBuilder } from 'discord.js';
import { config } from '@/config';
import { deckId } from '@/config/ids';
import type { MemberAction } from '@/types';
import { rowOf } from '../parts';

export const memberMenu = (action: MemberAction) => rowOf(new UserSelectMenuBuilder()
    .setCustomId(deckId(action))
    .setMaxValues(config.limits.maxTargets));
