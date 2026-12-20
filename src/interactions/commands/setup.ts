import { MessageFlags, PermissionFlagsBits, type ChatInputCommandInteraction } from 'discord.js';
import { patchGuild } from '@/database';
import { t } from '@/i18n';
import { notice, replacement } from '@/messages';
import { provisionGuild } from '@/services/setup/provision';
import { isLang, type Lang } from '@/types';
import { refuse } from '../shared/refuse';

export async function runSetup(interaction: ChatInputCommandInteraction<'cached'>, lang: Lang) {
    if (!interaction.memberPermissions.has(PermissionFlagsBits.ManageGuild)) return refuse(interaction, lang, 'adminOnly');
    await interaction.deferReply({ flags: MessageFlags.Ephemeral });

    const chosen = interaction.options.getString('language');
    if (isLang(chosen)) patchGuild(interaction.guildId, { lang: chosen });

    const gate = await provisionGuild(interaction.guild);
    return interaction.editReply(replacement(notice(t(lang, 'setup', { value: `<#${gate.id}>` }))));
}
