import { timingSafeEqual } from 'node:crypto';

const sameSecret = (given: string, expected: string) => {
    const a = Buffer.from(given);
    const b = Buffer.from(expected);
    return a.length === b.length && timingSafeEqual(a, b);
};

export const requireToken = (apiToken: string | undefined) => (handler: () => Response) => (request: Request) => {
    const given = request.headers.get('authorization')?.replace(/^Bearer /, '') ?? '';
    if (apiToken && !sameSecret(given, apiToken)) return new Response('Unauthorized', { status: 401 });
    return handler();
};
