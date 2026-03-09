import type { FastifyInstance } from 'fastify';

type FakeFastify = Pick<FastifyInstance, 'register'>;

describe('Application bootstrap', () => {
    let fastifyMock: jest.Mock;
    let fakeApp: FakeFastify;
    let registerMock: jest.Mock;
    let middlewaresMock: jest.Mock;
    let errorHandlerMock: jest.Mock;
    let rateLimitMiddlewareMock: jest.Mock;
    let dotenvConfigMock: jest.Mock;
    let getURIMock: jest.Mock;
    let randomBytesMock: jest.Mock;
    let initRoutesMock: jest.Mock;

    beforeEach(() => {
        jest.resetModules();
        jest.clearAllMocks();

        registerMock = jest.fn();

        fakeApp = {
            register: registerMock as FastifyInstance['register'],
        };

        fastifyMock = jest.fn(() => fakeApp);

        middlewaresMock = jest.fn();
        errorHandlerMock = jest.fn();
        rateLimitMiddlewareMock = jest.fn();
        dotenvConfigMock = jest.fn();
        getURIMock = jest.fn(() => '/base');
        initRoutesMock = jest.fn();

        randomBytesMock = jest.fn(() => ({
            toString: jest.fn(() => 'fake-id'),
        }));

        jest.doMock('fastify', () => ({
            __esModule: true,
            default: fastifyMock,
        }));

        jest.doMock('dotenv', () => ({
            __esModule: true,
            default: {
                config: dotenvConfigMock,
            },
        }));

        jest.doMock('@infrastructure/api/middlewares', () => ({
            middlewares: middlewaresMock,
            errorHandler: errorHandlerMock,
        }));

        jest.doMock('../../../src/infrastructure/api/middlewares/RateLimitMiddleware', () => ({
            rateLimitMiddleware: rateLimitMiddlewareMock,
        }));

        jest.doMock('@infrastructure/api/routers', () => ({
            initRoutes: initRoutesMock,
        }));

        jest.doMock('@util', () => ({
            getURI: getURIMock,
        }));

        jest.doMock('crypto', () => ({
            randomBytes: randomBytesMock,
        }));

        jest.doMock('reflect-metadata', () => ({}));
        jest.doMock('module-alias/register', () => ({}));
    });

    it('debe inicializar fastify, middlewares y rutas', async () => {
        const module = await import('../../../src/infrastructure/api/Application');
        const { application } = module;

        expect(dotenvConfigMock).toHaveBeenCalledTimes(1);
        expect(fastifyMock).toHaveBeenCalledTimes(1);

        expect(application).toBe(fakeApp);

        expect(middlewaresMock).toHaveBeenCalledWith(fakeApp);
        expect(rateLimitMiddlewareMock).toHaveBeenCalledWith(fakeApp);
        expect(errorHandlerMock).toHaveBeenCalledWith(fakeApp);

        expect(registerMock).toHaveBeenCalledWith(initRoutesMock, {
            prefix: '/base/api/v1',
        });
    });

    it('debe generar request id usando randomBytes', async () => {
        await import('../../../src/infrastructure/api/Application');

        const config = fastifyMock.mock.calls[0][0] as {
            genReqId: (_: unknown) => string;
        };

        const id = config.genReqId({});

        expect(randomBytesMock).toHaveBeenCalledWith(20);
        expect(id).toBe('fake-id');
    });

    it('debe registrar el plugin example en ajv', async () => {
        await import('../../../src/infrastructure/api/Application');

        const config = fastifyMock.mock.calls[0][0] as {
            ajv: {
                plugins: Array<(ajv: { addKeyword: (value: { keyword: string }) => void }) => unknown>;
            };
        };

        const plugin = config.ajv.plugins[0];

        const addKeywordMock = jest.fn();

        const ajvMock = {
            addKeyword: addKeywordMock,
        };

        const result = plugin(ajvMock);

        expect(addKeywordMock).toHaveBeenCalledWith({ keyword: 'example' });
        expect(result).toBe(ajvMock);
    });
});
