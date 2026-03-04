import { FastifyInstance } from 'fastify';
import rateLimit from '@fastify/rate-limit';
import { RATE_LIMIT_MAX, RATE_LIMIT_TIME_WINDOW } from '@util';

export const rateLimitMiddleware = async (app: FastifyInstance): Promise<void> => {
    await app.register(rateLimit, {
        max: RATE_LIMIT_MAX,
        timeWindow: RATE_LIMIT_TIME_WINDOW,
        errorResponseBuilder: () => ({
            statusCode: 429,
            error: 'Too Many Requests',
            message: 'Rate limit exceeded, retry in a few moments',
        }),
    });
};
