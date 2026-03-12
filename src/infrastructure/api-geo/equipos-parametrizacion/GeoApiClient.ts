import 'reflect-metadata';
import { inject, injectable } from 'inversify';
import got from 'got';
import { AUTH_CLIENT_ID, AUTH_CLIENT_SECRET, ENV_CREDENTIAL, GEO_REFERENCIACION } from '@util';
import { TYPES } from '@configuration/Types';
import { AuthTokenProvider } from '@domain/repository/AuthTokenProvider';
import { IGeoResponse } from './interfaces/GeoResponse';

@injectable()
export class GeoApiClient {
    constructor(
        @inject(TYPES.AuthTokenProvider)
        private readonly tokenProvider: AuthTokenProvider,
    ) {}
    async getGeo(direccion: string, codigo_dane_ciudad: string): Promise<IGeoResponse | undefined> {
        try {
            const json = {
                direccion,
                codigo_dane_ciudad,
            };
            const token = await this.tokenProvider.getToken();
            console.error('token obtenido', token);
            console.error('token ENV_CREDENTIAL', ENV_CREDENTIAL);
            console.error('token AUTH_CLIENT_ID', AUTH_CLIENT_ID);
            console.error('token AUTH_CLIENT_SECRET', AUTH_CLIENT_SECRET);
            const response = await got.post<IGeoResponse>({
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`,
                    x_client_name: 'cm-maestros-equipos',
                    x_request_id: 'req-maestros-equipos-' + new Date().getTime(),
                    x_timestamp: new Date().toISOString(),
                },
                url: `${GEO_REFERENCIACION}`,
                responseType: 'json',
                resolveBodyOnly: true,
                json,
            });
            return response;
        } catch (e) {
            console.error(`No se pudo obtener conectar al servicio de geo`, e);
            throw new Error(`Error en el servicio de GEO`);
        }
    }
}
