import { LabelBuilder, ModalBuilder, TextInputBuilder, TextInputStyle, type ModalSubmitInteraction } from 'discord.js';
import { config } from '@/config';
import { modalId } from '@/config/ids';
import { t } from '@/i18n';
import type { Lang, ModalAction } from '@/types';

export function roomModal(lang: Lang, action: ModalAction) {
    const input = new TextInputBuilder()
        .setCustomId('value')
        .setStyle(TextInputStyle.Short)
        .setMaxLength(action === 'rename' ? config.limits.roomNameLength : 2)
        .setRequired(true);
    return new ModalBuilder()
        .setCustomId(modalId(action))
        .setTitle(t(lang, `${action}Title`))
        .addLabelComponents(new LabelBuilder().setLabel(t(lang, `${action}Label`)).setTextInputComponent(input));
}

export const modalValue = (interaction: ModalSubmitInteraction) => interaction.fields.getTextInputValue('value').trim();
