import { startEuropol } from '@/core/boot';
import { log } from '@/utils/log';

startEuropol().catch((error) => {
    log.error('boot', error);
    process.exit(1);
});
