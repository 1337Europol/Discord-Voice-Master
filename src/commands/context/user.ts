import { ApplicationCommandType, ContextMenuCommandBuilder } from 'discord.js';
import type { MemberAction } from '@/types';

export const contextActions: Record<string, { action: MemberAction; fr: string }> = {
    Disconnect: { action: 'disconnect', fr: 'Déconnecter' },
    Blacklist: { action: 'blacklist', fr: 'Blacklister' },
    Unblacklist: { action: 'unblacklist', fr: 'Déblacklister' }
};

export const contextCommands = Object.entries(contextActions).map(([name, { fr }]) => new ContextMenuCommandBuilder()
    .setName(name)
    .setNameLocalizations({ fr })
    .setType(ApplicationCommandType.User));
