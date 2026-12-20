import {
    ActionRowBuilder, ContainerBuilder, SeparatorBuilder, SeparatorSpacingSize, TextDisplayBuilder,
    type MessageActionRowComponentBuilder
} from 'discord.js';

import { bannerGallery } from './banner';

export type Row = ActionRowBuilder<MessageActionRowComponentBuilder>;

export const text = (content: string) => new TextDisplayBuilder().setContent(content);
export const divider = () => new SeparatorBuilder().setDivider(true).setSpacing(SeparatorSpacingSize.Small);
export const box = () => new ContainerBuilder().addMediaGalleryComponents(bannerGallery());
export const row = () => new ActionRowBuilder<MessageActionRowComponentBuilder>();
export const rowOf = (component: MessageActionRowComponentBuilder) => row().addComponents(component);
