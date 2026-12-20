import { Events, type Client } from 'discord.js';
import { reportError } from '@/utils/log';
import { onChannelDelete } from './channel/delete';
import { onClientError } from './client/error';
import { onReady } from './client/ready';
import { onShardError } from './client/shardError';
import { onWarn } from './client/warn';
import { onGuildDelete } from './guild/delete';
import { onInteractionCreate } from './interaction/create';
import { onVoiceStateUpdate } from './voice/stateUpdate';

export function wireEvents(client: Client) {
    client.once(Events.ClientReady, (ready) => void onReady(ready).catch(reportError('ready')));
    client.on(Events.VoiceStateUpdate, (before, after) => void onVoiceStateUpdate(before, after).catch(reportError('voice')));
    client.on(Events.InteractionCreate, (interaction) => void onInteractionCreate(interaction));
    client.on(Events.ChannelDelete, onChannelDelete);
    client.on(Events.GuildDelete, onGuildDelete);

    client.on(Events.Error, onClientError);
    client.on(Events.ShardError, onShardError);
    client.on(Events.Warn, onWarn);
}
