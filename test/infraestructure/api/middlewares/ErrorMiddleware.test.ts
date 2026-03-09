import 'reflect-metadata';
import { ErrorCode, PubSubException } from '@domain/exceptions';
import { errorHandler } from '@infrastructure/api';
import type { FastifyInstance, FastifyError } from 'fastify';

describe('errorHandler', () => {
    let setErrorHandlerMock: jest.Mock;
    let registeredHandler: (error: unknown, req: { id: string }, reply: { code: jest.Mock; send: jest.Mock }) => void;

    beforeEach(() => {
        jest.clearAllMocks();

        setErrorHandlerMock = jest.fn((handler) => {
            registeredHandler = handler;
        });
    });

    it('debe registrar el error handler en la aplicación', () => {
        const appMock = {
            setErrorHandler: setErrorHandlerMock,
        } as unknown as FastifyInstance;

        errorHandler(appMock);

        expect(setErrorHandlerMock).toHaveBeenCalledTimes(1);
        expect(typeof registeredHandler).toBe('function');
    });

    it('debe responder correctamente cuando ocurre un SyntaxError', () => {
        const appMock = {
            setErrorHandler: setErrorHandlerMock,
        } as unknown as FastifyInstance;

        errorHandler(appMock);

        const error = new SyntaxError('JSON inválido');
        const req = { id: 'req-123' };
        const sendMock = jest.fn();
        const codeMock = jest.fn().mockReturnValue({ send: sendMock });
        const reply = {
            code: codeMock,
            send: sendMock,
        };

        registeredHandler(error, req, reply);

        expect(codeMock).toHaveBeenCalledWith(500);
        expect(sendMock).toHaveBeenCalledWith({
            isError: true,
            message: 'JSON inválido',
            code: ErrorCode.SYNTAX_ERROR,
            cause: 'Syntax error in JSON',
            timestamp: expect.any(Date),
            statusCode: 500,
            id: 'req-123',
        });
    });

    it('debe responder correctamente cuando ocurre una Exception', () => {
        const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => undefined);

        const appMock = {
            setErrorHandler: setErrorHandlerMock,
        } as unknown as FastifyInstance;

        errorHandler(appMock);

        const error = new PubSubException('Error de dominio', 'Causa controlada');
        const req = { id: 'req-456' };
        const sendMock = jest.fn();
        const codeMock = jest.fn().mockReturnValue({ send: sendMock });
        const reply = {
            code: codeMock,
            send: sendMock,
        };

        registeredHandler(error, req, reply);

        expect(codeMock).toHaveBeenCalledWith(error.statusCode);
        expect(sendMock).toHaveBeenCalledWith({
            isError: true,
            message: 'Error de dominio',
            code: error.code,
            cause: 'Causa controlada',
            timestamp: expect.any(Date),
            statusCode: error.statusCode,
            id: 'req-456',
        });

        consoleSpy.mockRestore();
    });

    it('debe usar el traductor por defecto para un FastifyError normal', () => {
        const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => undefined);

        const appMock = {
            setErrorHandler: setErrorHandlerMock,
        } as unknown as FastifyInstance;

        errorHandler(appMock);

        const error = {
            message: 'Error genérico',
            code: 'FST_ERR_BAD_STATUS_CODE',
            statusCode: 400,
            stack: 'stack trace',
        } as Partial<FastifyError>;

        const req = { id: 'req-789' };
        const sendMock = jest.fn();
        const codeMock = jest.fn().mockReturnValue({ send: sendMock });
        const reply = {
            code: codeMock,
            send: sendMock,
        };

        registeredHandler(error, req, reply);

        expect(consoleSpy).toHaveBeenCalledWith('log default translator: ', error);
        expect(codeMock).toHaveBeenCalledWith(500);
        expect(sendMock).toHaveBeenCalledWith({
            isError: true,
            message: 'Error genérico',
            code: 'FST_ERR_BAD_STATUS_CODE',
            cause: 'Default translator error',
            timestamp: expect.any(Date),
            statusCode: 500,
            id: 'req-789',
        });

        consoleSpy.mockRestore();
    });

    it('debe transformar un string en FastifyError usando toFastifyError', () => {
        const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => undefined);

        const appMock = {
            setErrorHandler: setErrorHandlerMock,
        } as unknown as FastifyInstance;

        errorHandler(appMock);

        const req = { id: 'req-999' };
        const sendMock = jest.fn();
        const codeMock = jest.fn().mockReturnValue({ send: sendMock });
        const reply = {
            code: codeMock,
            send: sendMock,
        };

        registeredHandler('falló horrible', req, reply);

        expect(consoleSpy).toHaveBeenCalledWith('log default translator: ', {
            name: 'Error',
            message: 'falló horrible',
            code: 'UNKNOWN',
            statusCode: 500,
        });

        expect(codeMock).toHaveBeenCalledWith(500);
        expect(sendMock).toHaveBeenCalledWith({
            isError: true,
            message: 'falló horrible',
            code: 'UNKNOWN',
            cause: 'Default translator error',
            timestamp: expect.any(Date),
            statusCode: 500,
            id: 'req-999',
        });

        consoleSpy.mockRestore();
    });
});
