import { RateLimitError } from 'discord.js';
import { t } from '@/i18n';
import type { Lang } from '@/types';

export function describeFailure(lang: Lang, error: unknown) {
    if (error instanceof RateLimitError) {
        return t(lang, 'rateLimited', { value: Math.max(1, Math.ceil(error.retryAfter / 60_000)) });
    }
    return t(lang, 'error');
}
