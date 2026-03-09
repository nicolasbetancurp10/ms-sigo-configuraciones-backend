import { FastifyInstance } from 'fastify';
import rateLimit from '@fastify/rate-limit';
import { rateLimitMiddleware } from '@infrastructure/api/middlewares/RateLimitMiddleware';
import { RATE_LIMIT_MAX, RATE_LIMIT_TIME_WINDOW } from '@util';

jest.mock('@fastify/rate-limit', () => jest.fn());

describe('rateLimitMiddleware', () => {
    let appMock: Partial<FastifyInstance>;
    let registerMock: jest.Mock;

    beforeEach(() => {
        registerMock = jest.fn().mockResolvedValue(undefined);

        appMock = {
            register: registerMock,
        };

        jest.clearAllMocks();
    });

    it('debe registrar el plugin de rate limit con la configuración esperada', async () => {
        await rateLimitMiddleware(appMock as FastifyInstance);

        expect(registerMock).toHaveBeenCalledWith(rateLimit, {
            max: RATE_LIMIT_MAX,
            timeWindow: RATE_LIMIT_TIME_WINDOW,
            errorResponseBuilder: expect.any(Function),
        });
    });

    it('debe construir la respuesta de error esperada', async () => {
        await rateLimitMiddleware(appMock as FastifyInstance);

        const config = registerMock.mock.calls[0][1];
        const result = config.errorResponseBuilder();

        expect(result).toEqual({
            statusCode: 429,
            error: 'Too Many Requests',
            message: 'Rate limit exceeded, retry in a few moments',
        });
    });

    it('debe esperar la ejecución de app.register', async () => {
        await rateLimitMiddleware(appMock as FastifyInstance);

        expect(registerMock).toHaveBeenCalledTimes(1);
    });
});
