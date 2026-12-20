import { SlashCommandBuilder } from 'discord.js';

export const languageCommand = new SlashCommandBuilder()
    .setName('language')
    .setDescription('Choose your language')
    .setDescriptionLocalizations({ fr: 'Choisis ta langue' });
