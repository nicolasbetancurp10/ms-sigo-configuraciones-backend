import { FastifyInstance } from 'fastify';
import cors from '@fastify/cors';
import helmet from '@fastify/helmet';
import formbody from '@fastify/formbody';
import { middlewares } from '@infrastructure/api/middlewares';
import { obtenerValidadorCors } from '@util';

jest.mock('@fastify/cors', () => jest.fn());
jest.mock('@fastify/helmet', () => jest.fn());
jest.mock('@fastify/formbody', () => jest.fn());
jest.mock('@util', () => ({
    obtenerValidadorCors: jest.fn(),
}));

describe('middlewares', () => {
    let appMock: Partial<FastifyInstance>;
    let registerMock: jest.Mock;
    let addHookMock: jest.Mock;

    beforeEach(() => {
        registerMock = jest.fn();
        addHookMock = jest.fn();

        appMock = {
            register: registerMock,
            addHook: addHookMock,
        };

        jest.clearAllMocks();
        process.env.ALLOWED_ORIGINS = 'http://localhost:3000,https://midominio.com';
    });

    it('debe registrar cors con la configuración de origin', () => {
        (obtenerValidadorCors as jest.Mock).mockReturnValue(jest.fn());

        middlewares(appMock as FastifyInstance);

        expect(registerMock).toHaveBeenCalledWith(cors, {
            origin: expect.any(Function),
        });
    });

    it('debe registrar formbody', () => {
        (obtenerValidadorCors as jest.Mock).mockReturnValue(jest.fn());

        middlewares(appMock as FastifyInstance);

        expect(registerMock).toHaveBeenCalledWith(formbody);
    });

    it('debe registrar helmet con la configuración esperada', () => {
        (obtenerValidadorCors as jest.Mock).mockReturnValue(jest.fn());

        middlewares(appMock as FastifyInstance);

        expect(registerMock).toHaveBeenCalledWith(helmet, {
            referrerPolicy: { policy: 'strict-origin-when-cross-origin' },
            contentSecurityPolicy: {
                directives: {
                    defaultSrc: ["'self'"],
                    styleSrc: ["'self'", "'unsafe-inline'"],
                    imgSrc: ["'self'", 'data:', 'validator.swagger.io'],
                    scriptSrc: ["'self'", "'unsafe-inline'", 'https:'],
                    upgradeInsecureRequests: [],
                },
            },
            hsts: {
                maxAge: 31536000,
                includeSubDomains: true,
                preload: true,
            },
        });
    });

    it('debe agregar el hook onSend', () => {
        (obtenerValidadorCors as jest.Mock).mockReturnValue(jest.fn());

        middlewares(appMock as FastifyInstance);

        expect(addHookMock).toHaveBeenCalledWith('onSend', expect.any(Function));
    });

    it('debe ejecutar el hook onSend y agregar el header Permissions-Policy', async () => {
        (obtenerValidadorCors as jest.Mock).mockReturnValue(jest.fn());

        middlewares(appMock as FastifyInstance);

        const hook = addHookMock.mock.calls[0][1];
        const replyMock = {
            header: jest.fn(),
        };
        const payload = { ok: true };

        const result = await hook({}, replyMock, payload);

        expect(replyMock.header).toHaveBeenCalledWith(
            'Permissions-Policy',
            'camera=(), microphone=(), geolocation=(), payment=(), usb=()',
        );
        expect(result).toBe(payload);
    });

    it('debe convertir allow string "true" a boolean true en cors origin', () => {
        const validatorMock = jest.fn((_origin, cb) => cb(null, 'true'));
        (obtenerValidadorCors as jest.Mock).mockReturnValue(validatorMock);

        middlewares(appMock as FastifyInstance);

        const corsConfig = registerMock.mock.calls.find((call) => call[0] === cors)?.[1];
        const originFn = corsConfig.origin;
        const callbackMock = jest.fn();

        originFn('http://localhost:3000', callbackMock);

        expect(obtenerValidadorCors).toHaveBeenCalledWith(process.env.ALLOWED_ORIGINS);
        expect(callbackMock).toHaveBeenCalledWith(null, true);
    });

    it('debe convertir allow string diferente de "true" a boolean false en cors origin', () => {
        const validatorMock = jest.fn((_origin, cb) => cb(null, 'false'));
        (obtenerValidadorCors as jest.Mock).mockReturnValue(validatorMock);

        middlewares(appMock as FastifyInstance);

        const corsConfig = registerMock.mock.calls.find((call) => call[0] === cors)?.[1];
        const originFn = corsConfig.origin;
        const callbackMock = jest.fn();

        originFn('http://localhost:3000', callbackMock);

        expect(callbackMock).toHaveBeenCalledWith(null, false);
    });

    it('debe retornar allow boolean sin transformarlo en cors origin', () => {
        const validatorMock = jest.fn((_origin, cb) => cb(null, true));
        (obtenerValidadorCors as jest.Mock).mockReturnValue(validatorMock);

        middlewares(appMock as FastifyInstance);

        const corsConfig = registerMock.mock.calls.find((call) => call[0] === cors)?.[1];
        const originFn = corsConfig.origin;
        const callbackMock = jest.fn();

        originFn('http://localhost:3000', callbackMock);

        expect(callbackMock).toHaveBeenCalledWith(null, true);
    });

    it('debe propagar el error en cors origin', () => {
        const error = new Error('error cors');
        const validatorMock = jest.fn((_origin, cb) => cb(error, false));
        (obtenerValidadorCors as jest.Mock).mockReturnValue(validatorMock);

        middlewares(appMock as FastifyInstance);

        const corsConfig = registerMock.mock.calls.find((call) => call[0] === cors)?.[1];
        const originFn = corsConfig.origin;
        const callbackMock = jest.fn();

        originFn('http://localhost:3000', callbackMock);

        expect(callbackMock).toHaveBeenCalledWith(error, false);
    });

    it('debe usar string vacío si ALLOWED_ORIGINS no está definido', () => {
        delete process.env.ALLOWED_ORIGINS;

        const validatorMock = jest.fn((_origin, cb) => cb(null, true));
        (obtenerValidadorCors as jest.Mock).mockReturnValue(validatorMock);

        middlewares(appMock as FastifyInstance);

        const corsConfig = registerMock.mock.calls.find((call) => call[0] === cors)?.[1];
        const originFn = corsConfig.origin;
        const callbackMock = jest.fn();

        originFn('http://localhost:3000', callbackMock);

        expect(obtenerValidadorCors).toHaveBeenCalledWith('');
    });
});
