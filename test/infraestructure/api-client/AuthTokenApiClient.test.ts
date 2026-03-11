import type { Mock } from 'jest-mock';

const mockGetToken = jest.fn();

jest.mock('@itcoordinadora/auth-token-manager', () => {
    const ErrorType = {
        CONFIGURATION: 'CONFIGURATION',
        API_REQUEST: 'API_REQUEST',
        INVALID_RESPONSE: 'INVALID_RESPONSE',
    } as const;

    class AuthTokenError extends Error {
        type: typeof ErrorType[keyof typeof ErrorType];
        constructor(message: string, type: typeof ErrorType[keyof typeof ErrorType]) {
            super(message);
            this.type = type;
        }
    }
    const AuthTokenManager = jest.fn().mockImplementation((_cfg: unknown) => ({
        getToken: (...args: unknown[]) => mockGetToken(...args),
    }));

    return { __esModule: true, ErrorType, AuthTokenError, AuthTokenManager };
});

const buildAuthConfigMock = jest.fn().mockReturnValue({
    clientId: 'id',
    clientSecret: 'secret',
    url: 'https://issuer',
});
jest.mock('@configuration/authTokenConfig', () => ({
    __esModule: true,
    buildAuthConfig: (...args: unknown[]) => buildAuthConfigMock(...args),
}));

const consoleErrSpy = jest.spyOn(console, 'error').mockImplementation(() => {
    return;
});
import { AuthTokenManager, AuthTokenError, ErrorType } from '@itcoordinadora/auth-token-manager';
import { AuthTokenManagerProvider } from '@infrastructure/api-client/Auth/ConsultarAuthClient';

const resetSingleton = () => {
    Reflect.set(AuthTokenManagerProvider as unknown as object, 'instance', undefined);
};

describe('AuthTokenManagerProvider', () => {
    beforeEach(() => {
        jest.clearAllMocks();
        resetSingleton();
    });

    afterAll(() => {
        consoleErrSpy.mockRestore();
    });

    test('happy path: retorna token y construye el manager una sola vez', async () => {
        mockGetToken.mockResolvedValueOnce('TOKEN_OK');

        const provider = new AuthTokenManagerProvider();
        const token = await provider.getToken();

        expect(buildAuthConfigMock).toHaveBeenCalledTimes(1);
        expect((AuthTokenManager as unknown as Mock<unknown>).mock.calls.length).toBe(1);
        expect(mockGetToken).toHaveBeenCalledTimes(1);
        expect(token).toBe('TOKEN_OK');
    });

    test('singleton: múltiples instancias comparten el mismo manager', async () => {
        mockGetToken.mockResolvedValue('TOKEN_SHARED');

        const p1 = new AuthTokenManagerProvider();
        const p2 = new AuthTokenManagerProvider();

        await p1.getToken();
        await p2.getToken();

        expect((AuthTokenManager as unknown as Mock<unknown>).mock.calls.length).toBe(1);
        expect(mockGetToken).toHaveBeenCalledTimes(2);
    });

    test('AuthTokenError CONFIGURATION: se re-lanza tal cual', async () => {
        mockGetToken.mockRejectedValueOnce(new AuthTokenError('cfg inválida', ErrorType.CONFIGURATION));

        const provider = new AuthTokenManagerProvider();

        await expect(provider.getToken()).rejects.toEqual(
            expect.objectContaining({ message: 'cfg inválida', type: ErrorType.CONFIGURATION }),
        );
        expect(consoleErrSpy).toHaveBeenCalled();
    });

    test('AuthTokenError API_REQUEST: se re-lanza tal cual', async () => {
        mockGetToken.mockRejectedValueOnce(new AuthTokenError('falló el issuer', ErrorType.API_REQUEST));

        const provider = new AuthTokenManagerProvider();

        await expect(provider.getToken()).rejects.toEqual(
            expect.objectContaining({ message: 'falló el issuer', type: ErrorType.API_REQUEST }),
        );
    });

    test('AuthTokenError INVALID_RESPONSE: se re-lanza tal cual', async () => {
        mockGetToken.mockRejectedValueOnce(new AuthTokenError('respuesta inválida', ErrorType.INVALID_RESPONSE));

        const provider = new AuthTokenManagerProvider();

        await expect(provider.getToken()).rejects.toEqual(
            expect.objectContaining({ message: 'respuesta inválida', type: ErrorType.INVALID_RESPONSE }),
        );
    });

    test('Error genérico: se re-lanza el mismo Error', async () => {
        mockGetToken.mockRejectedValueOnce(new Error('boom'));

        const provider = new AuthTokenManagerProvider();

        await expect(provider.getToken()).rejects.toThrow('boom');
        expect(consoleErrSpy).toHaveBeenCalled();
    });

    test('throw no-Error: lanza Error estándar', async () => {
        mockGetToken.mockRejectedValueOnce('what');

        const provider = new AuthTokenManagerProvider();

        await expect(provider.getToken()).rejects.toThrow('Unknown error obtaining auth token');
        expect(consoleErrSpy).toHaveBeenCalled();
    });
});
