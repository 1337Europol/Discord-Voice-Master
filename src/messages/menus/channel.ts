import { StringSelectMenuBuilder, type VoiceBasedChannel } from 'discord.js';
import { deckId } from '@/config/ids';
import { rowOf } from '../parts';

export const channelMenu = (channels: VoiceBasedChannel[]) => rowOf(new StringSelectMenuBuilder()
    .setCustomId(deckId('info'))
    .addOptions(channels.slice(0, 25).map((channel) => ({ label: channel.name.slice(0, 100), value: channel.id }))));
