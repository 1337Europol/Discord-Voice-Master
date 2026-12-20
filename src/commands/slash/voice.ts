import { SlashCommandBuilder, type SlashCommandSubcommandBuilder } from 'discord.js';
import { config } from '@/config';

type Extend = (sub: SlashCommandSubcommandBuilder) => unknown;

const memberOption: Extend = (sub) => sub.addUserOption((option) => option
    .setName('member').setDescription('Member').setDescriptionLocalizations({ fr: 'Membre' }).setRequired(true));

const nameOption: Extend = (sub) => sub.addStringOption((option) => option
    .setName('name').setDescription('Name').setDescriptionLocalizations({ fr: 'Nom' })
    .setRequired(true).setMaxLength(config.limits.roomNameLength));

const limitOption: Extend = (sub) => sub.addIntegerOption((option) => option
    .setName('value').setDescription('Limit').setDescriptionLocalizations({ fr: 'Limite' })
    .setRequired(true).setMinValue(0).setMaxValue(config.limits.maxUserLimit));

const specs: [name: string, en: string, fr: string, extend?: Extend][] = [
    ['lock', 'Lock your channel', 'Verrouille ton salon'],
    ['unlock', 'Unlock your channel', 'Déverrouille ton salon'],
    ['ghost', 'Hide your channel', 'Masque ton salon'],
    ['reveal', 'Reveal your channel', 'Affiche ton salon'],
    ['claim', 'Claim the channel', 'Récupère le salon'],
    ['info', 'Channel information', 'Infos du salon'],
    ['activity', 'Start an activity', 'Lance une activité'],
    ['increase', 'Increase the limit', 'Augmente la limite'],
    ['decrease', 'Decrease the limit', 'Diminue la limite'],
    ['disconnect', 'Disconnect a member', 'Déconnecte un membre', memberOption],
    ['permit', 'Allow a member', 'Autorise un membre', memberOption],
    ['unpermit', 'Remove a member access', 'Retire l’accès à un membre', memberOption],
    ['blacklist', 'Blacklist a member', 'Blackliste un membre', memberOption],
    ['unblacklist', 'Unblacklist a member', 'Retire un membre de la blacklist', memberOption],
    ['rename', 'Rename your channel', 'Renomme ton salon', nameOption],
    ['limit', 'Set the user limit (0 = unlimited)', 'Définis la limite (0 = illimitée)', limitOption]
];

export const voiceCommand = new SlashCommandBuilder()
    .setName('voice')
    .setDescription('Manage your voice channel')
    .setDescriptionLocalizations({ fr: 'Gère ton salon vocal' });

for (const [name, en, fr, extend] of specs) {
    voiceCommand.addSubcommand((sub) => {
        sub.setName(name).setDescription(en).setDescriptionLocalizations({ fr });
        extend?.(sub);
        return sub;
    });
}
