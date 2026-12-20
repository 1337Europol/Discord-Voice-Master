export function createCooldown(windowMs: number) {
    const until = new Map<string, number>();

    setInterval(() => {
        const now = Date.now();
        for (const [key, deadline] of until) if (deadline <= now) until.delete(key);
    }, Math.max(windowMs * 10, 30_000)).unref();

    return {
        blocked(key: string) {
            const now = Date.now();
            if ((until.get(key) ?? 0) > now) return true;
            until.set(key, now + windowMs);
            return false;
        }
    };
}
