import { ActivityType, type PresenceData } from 'discord.js';
import { config } from '@/config';

export function buildPresence(): PresenceData {
    const { status, customState, streamName, streamUrl } = config.presence;

    if (status === 'streaming') {
        return {
            status: 'online',
            activities: [{ type: ActivityType.Streaming, name: streamName, url: streamUrl, state: customState || undefined }]
        };
    }

    return {
        status,
        activities: customState ? [{ type: ActivityType.Custom, name: 'custom', state: customState }] : []
    };
}
