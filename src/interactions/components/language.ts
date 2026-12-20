import type { ButtonInteraction } from 'discord.js';
import { findRoomByBoss, saveMemberLang } from '@/database';
import { t } from '@/i18n';
import { notice, replacement } from '@/messages';
import { refreshDeck } from '@/services/rooms';
import type { Lang } from '@/types';

export async function chooseLanguage(interaction: ButtonInteraction<'cached'>, choice: { lang: Lang; userId: string }) {
    const { guild, user } = interaction;
    if (choice.userId !== user.id) return interaction.deferUpdate();

    saveMemberLang(guild.id, user.id, choice.lang);
    await interaction.update(replacement(notice(t(choice.lang, 'saved'))));

    const owned = findRoomByBoss(guild.id, user.id);
    const channel = owned && guild.channels.cache.get(owned.id);
    if (channel?.isVoiceBased()) await refreshDeck(channel, user.id);
}
