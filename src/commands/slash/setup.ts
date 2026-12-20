import { PermissionFlagsBits, SlashCommandBuilder } from 'discord.js';
import { langs } from '@/types';

const names: Record<(typeof langs)[number], string> = { fr: 'Français', en: 'English' };

export const setupCommand = new SlashCommandBuilder()
    .setName('setup')
    .setDescription('Set up the voice system')
    .setDescriptionLocalizations({ fr: 'Configure le système vocal' })
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild)
    .addStringOption((option) => option
        .setName('language')
        .setDescription('Server language')
        .setDescriptionLocalizations({ fr: 'Langue du serveur' })
        .addChoices(...langs.map((value) => ({ name: names[value], value }))));
