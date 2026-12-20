import { emojiText } from '@/services/emojis/registry';
import { box, divider, text, type Row } from '../parts';

export function notice(content: string, ok = true, extra?: Row) {
    const container = box().addTextDisplayComponents(text(`${emojiText(ok ? 'success' : 'error')} ${content}`));
    if (extra) container.addSeparatorComponents(divider()).addActionRowComponents(extra);
    return container;
}
