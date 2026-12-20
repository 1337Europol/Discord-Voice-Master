import { ButtonBuilder, ButtonStyle } from 'discord.js';
import { langId } from '@/config/ids';
import { row } from '../parts';

export const languageButtons = (userId: string) => row().addComponents(
    new ButtonBuilder().setCustomId(langId('fr', userId)).setLabel('Français').setEmoji('🇫🇷').setStyle(ButtonStyle.Secondary),
    new ButtonBuilder().setCustomId(langId('en', userId)).setLabel('English').setEmoji('🇬🇧').setStyle(ButtonStyle.Secondary)
);
