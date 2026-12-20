import { StringSelectMenuBuilder } from 'discord.js';
import { config } from '@/config';
import { deckId } from '@/config/ids';
import { rowOf } from '../parts';

export const activityMenu = () => rowOf(new StringSelectMenuBuilder()
    .setCustomId(deckId('activity'))
    .addOptions(Object.entries(config.activities).map(([label, value]) => ({ label, value }))));
