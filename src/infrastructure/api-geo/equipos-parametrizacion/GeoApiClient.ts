import 'reflect-metadata';
import { injectable } from 'inversify';
import got from 'got';
import { GeoResponse } from './interfaces/GeoResponse';
import { GEO_REFERENCIACION } from '@util';

@injectable()
export class GeoApiClient {
    async getGeo(direccion: string, codigo_dane_ciudad: string): Promise<GeoResponse | undefined> {
        try {
            const json = {
                direccion,
                codigo_dane_ciudad,
                categoria: 1,
                codigo: '1234',
                tipo_codigo: 1,
            };
            console.log(json);
            console.log(GEO_REFERENCIACION);
            const response = await got.post<GeoResponse>({
                url: `${GEO_REFERENCIACION}`,
                responseType: 'json',
                resolveBodyOnly: true,
                json,
            });
            if (response.response) return response;
        } catch (e) {
            console.error(`No se pudo obtener conectar al servicio de geo`, e);
            throw new Error(`El equipo no pudo ser registrado`);
        }
    }
}


