import { log } from '@/utils/log';

const forceExitAfterMs = 10_000;

export function armGuards(shutdown: () => Promise<void> | void) {
    let stopping = false;

    const stop = async (code: number) => {
        if (stopping) return;
        stopping = true;
        setTimeout(() => process.exit(code || 1), forceExitAfterMs).unref();
        try {
            await shutdown();
        } catch (error) {
            log.error('shutdown', error);
        }
        process.exit(code);
    };

    process.on('unhandledRejection', (reason) => log.error('unhandledRejection', reason));
    process.on('uncaughtException', (error) => {
        log.error('uncaughtException', error);
        void stop(1);
    });
    process.once('SIGINT', () => void stop(0));
    process.once('SIGTERM', () => void stop(0));
}
