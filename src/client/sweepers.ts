import { Options } from 'discord.js';

export const sweepers = {
    ...Options.DefaultSweeperSettings,
    guildMembers: {
        interval: 3600,
        filter: () => (member: { id: string; client: { user: { id: string } }; voice: { channelId: string | null } }) =>
            member.id !== member.client.user.id && !member.voice.channelId
    },
    users: {
        interval: 3600,
        filter: () => (user: { id: string; client: { user: { id: string } } }) => user.id !== user.client.user.id
    }
};
