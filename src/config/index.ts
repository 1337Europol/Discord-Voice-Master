import type { Lang } from '@/types';
import { activities } from './activities';
import { banner } from './banner';
import { emojis } from './emojis';
import { limits } from './limits';
import { names } from './names';
import { presence } from './presence';

export const config = {
    defaultLang: 'fr' as Lang,
    presence,
    banner,
    names,
    limits,
    emojis,
    activities
};
