import type { Room } from '@/types';

export const bossPermissions = {
    ViewChannel: true,
    Connect: true,
    Speak: true,
    Stream: true,
    ManageChannels: true,
    MoveMembers: true
};

export const isBoss = (room: Room, userId: string) => room.bossId === userId;
