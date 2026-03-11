import 'reflect-metadata';
import { injectable } from 'inversify';
import { AuthTokenError, ErrorType, AuthTokenManager as LibAuthTokenManager } from '@itcoordinadora/auth-token-manager';
import { buildAuthConfig } from '@configuration/authTokenConfig';
import { AuthTokenProvider } from '@domain/repository/AuthTokenProvider';

@injectable()
export class AuthTokenManagerProvider implements AuthTokenProvider {
    private static instance: LibAuthTokenManager;

    private get manager(): LibAuthTokenManager {
        if (!AuthTokenManagerProvider.instance) {
            const cfg = buildAuthConfig();
            AuthTokenManagerProvider.instance = new LibAuthTokenManager(cfg);
        }
        return AuthTokenManagerProvider.instance;
    }

    async getToken(): Promise<string> {
        try {
            return await this.manager.getToken();
        } catch (err: unknown) {
            if (err instanceof AuthTokenError) {
                let msg = 'Error controlado';
                if (err.type === ErrorType.CONFIGURATION) msg = 'Verifica la configuración';
                else if (err.type === ErrorType.API_REQUEST) msg = 'Error en la solicitud al emisor de tokens';
                else if (err.type === ErrorType.INVALID_RESPONSE) msg = 'Respuesta inesperada del servicio';
                console.error(msg, err.message);
                throw err;
            }

            if (err instanceof Error) {
                console.error('Error obteniendo token', err.message);
                throw err;
            }

            console.error('Error desconocido obteniendo token');
            throw new Error('Unknown error obtaining auth token');
        }
    }

    async close(): Promise<void> {
        return;
    }
}
