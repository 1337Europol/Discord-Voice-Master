import type { VoiceBasedChannel } from 'discord.js';

export const isEmpty = (channel: VoiceBasedChannel) =>
    !channel.guild.voiceStates.cache.some((state) => state.channelId === channel.id);

export const countInside = (channel: VoiceBasedChannel) =>
    channel.guild.voiceStates.cache.filter((state) => state.channelId === channel.id).size;
