import type { Interaction } from 'discord.js';
import { config } from '@/config';
import { readLangId } from '@/config/ids';
import { resolveLang } from '@/database';
import { languagePrompt, privateMessage } from '@/messages';
import { createCooldown } from '@/utils/cooldown';
import { runContextMenu, runSlash } from './commands';
import { runDeckComponent } from './components/deck';
import { chooseLanguage } from './components/language';
import { runRoomModal } from './modals/room';
import { needsLanguage } from './shared/languageGate';
import { refuse } from './shared/refuse';

const actionCooldown = createCooldown(config.limits.actionCooldownMs);

export async function routeInteraction(interaction: Interaction) {
    if (!interaction.inCachedGuild() || !interaction.isRepliable()) return;

    if (interaction.isButton()) {
        const choice = readLangId(interaction.customId);
        if (choice) return chooseLanguage(interaction, choice);
    }

    if (needsLanguage(interaction)) return interaction.reply(privateMessage(languagePrompt(interaction.user.id)));

    const lang = resolveLang(interaction.guildId, interaction.user.id);
    const throttled = (interaction.isButton() || interaction.isCommand())
        && actionCooldown.blocked(`${interaction.guildId}:${interaction.user.id}`);
    if (throttled) return refuse(interaction, lang, 'slowDown');

    if (interaction.isUserContextMenuCommand()) return runContextMenu(interaction);
    if (interaction.isChatInputCommand()) return runSlash(interaction, lang);
    if (interaction.isModalSubmit()) return runRoomModal(interaction, lang);
    if (interaction.isMessageComponent()) return runDeckComponent(interaction, lang);
}
