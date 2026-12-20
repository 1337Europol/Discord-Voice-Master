export const deckGroups = [
    { name: 'access', actions: ['lock', 'unlock', 'ghost', 'reveal', 'claim'] },
    { name: 'members', actions: ['permit', 'unpermit', 'disconnect', 'blacklist', 'unblacklist'] },
    { name: 'channel', actions: ['rename', 'decrease', 'increase', 'activity', 'info'] }
] as const;
export type DeckGroup = (typeof deckGroups)[number]['name'];
export type DeckAction = (typeof deckGroups)[number]['actions'][number];
export const deckActions: readonly DeckAction[] = deckGroups.flatMap((group) => [...group.actions]);
export const isDeckAction = (value: string): value is DeckAction => deckActions.includes(value as DeckAction);

export const modalActions = ['rename', 'increase', 'decrease'] as const;
export type ModalAction = (typeof modalActions)[number];
export const isModalAction = (value: string): value is ModalAction => modalActions.includes(value as ModalAction);

export const memberActions = ['disconnect', 'permit', 'unpermit', 'blacklist', 'unblacklist'] as const;
export type MemberAction = (typeof memberActions)[number];
export const isMemberAction = (value: string): value is MemberAction => memberActions.includes(value as MemberAction);
