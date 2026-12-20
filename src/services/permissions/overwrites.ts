import { OverwriteType, PermissionFlagsBits as P, type CategoryChannel, type OverwriteData } from 'discord.js';

interface Overwrite {
    id: string;
    type: OverwriteType;
    allow: bigint;
    deny: bigint;
}

export function roomOverwrites(parent: CategoryChannel | null, botId: string, bossId: string): OverwriteData[] {
    const merged = new Map<string, Overwrite>();
    for (const entry of parent?.permissionOverwrites.cache.values() ?? []) {
        merged.set(entry.id, { id: entry.id, type: entry.type, allow: entry.allow.bitfield, deny: entry.deny.bitfield });
    }

    const grant = (id: string, flags: bigint[]) => {
        const mask = flags.reduce((bits, flag) => bits | flag, 0n);
        const base = merged.get(id);
        merged.set(id, { id, type: OverwriteType.Member, allow: (base?.allow ?? 0n) | mask, deny: (base?.deny ?? 0n) & ~mask });
    };

    grant(botId, [P.ViewChannel, P.Connect, P.ManageChannels, P.SendMessages]);
    grant(bossId, [P.ViewChannel, P.Connect, P.Speak, P.Stream, P.ManageChannels, P.MoveMembers]);
    return [...merged.values()];
}
