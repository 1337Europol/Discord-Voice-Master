import { MessageFlags, type ChatInputCommandInteraction } from 'discord.js';
import { playAction } from '@/services/actions';
import type { Lang } from '@/types';
import { refuse } from '../shared/refuse';

export async function runVoice(interaction: ChatInputCommandInteraction<'cached'>, lang: Lang) {
    const inside = interaction.member.voice.channelId;
    if (!inside || interaction.channelId !== inside) return refuse(interaction, lang, 'wrongPlace');

    const value = interaction.options.getUser('member')?.id
        ?? interaction.options.getString('name')
        ?? interaction.options.getInteger('value')?.toString();
    await interaction.deferReply({ flags: MessageFlags.Ephemeral });
    return playAction(interaction, interaction.options.getSubcommand(), value);
}
