import type { Interaction } from 'discord.js';
import { resolveLang } from '@/database';
import { routeInteraction } from '@/interactions';
import { describeFailure } from '@/interactions/shared/failure';
import { notice, privateMessage } from '@/messages';
import { log } from '@/utils/log';

export async function onInteractionCreate(interaction: Interaction) {
    try {
        await routeInteraction(interaction);
    } catch (error) {
        log.error('interaction', error);
        if (!interaction.inCachedGuild() || !interaction.isRepliable()) return;
        const lang = resolveLang(interaction.guildId, interaction.user.id);
        const payload = privateMessage(notice(describeFailure(lang, error), false));
        const send = interaction.deferred || interaction.replied ? interaction.followUp(payload) : interaction.reply(payload);
        await send.catch(() => null);
    }
}
