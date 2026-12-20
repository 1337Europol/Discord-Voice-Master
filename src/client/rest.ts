import { config } from '@/config';

export const rest = {
    rejectOnRateLimit: (info: { retryAfter: number }) => info.retryAfter > config.limits.maxRateLimitWaitMs
};
