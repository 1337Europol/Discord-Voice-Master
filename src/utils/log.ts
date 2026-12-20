type Level = 'info' | 'warn' | 'error';

const write = (level: Level) => (scope: string, ...details: unknown[]) =>
    console[level](`${new Date().toISOString()} [europol:${scope}]`, ...details);

export const log = { info: write('info'), warn: write('warn'), error: write('error') };

export const reportError = (scope: string) => (error: unknown) => log.error(scope, error);
