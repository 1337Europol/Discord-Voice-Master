import { languageButtons } from '../buttons/language';
import { box, divider, text } from '../parts';

export const languagePrompt = (userId: string) => box()
    .addTextDisplayComponents(text(`<@${userId}>\n### Choisis ta langue\n### Choose your language`))
    .addSeparatorComponents(divider())
    .addActionRowComponents(languageButtons(userId));
