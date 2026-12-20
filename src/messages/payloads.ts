import { MessageFlags, type ContainerBuilder } from 'discord.js';
import { bannerFiles } from './banner';

const body = (container: ContainerBuilder) => ({
    components: [container],
    files: bannerFiles(),
    allowedMentions: { parse: [] }
});

export const publicMessage = (container: ContainerBuilder) => ({
    ...body(container),
    flags: MessageFlags.IsComponentsV2 as const
});

export const privateMessage = (container: ContainerBuilder) => ({
    ...body(container),
    flags: [MessageFlags.IsComponentsV2, MessageFlags.Ephemeral] as const
});

export const replacement = (container: ContainerBuilder) => ({
    ...body(container),
    attachments: [],
    flags: MessageFlags.IsComponentsV2 as const
});
