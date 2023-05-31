import 'reflect-metadata';
import { injectable } from 'inversify';
import got from 'got';
import { EquiposResponse } from './interfaces/EquiposResponse';
import { URL_EQUIPOS } from '@util';
import { EquipoFijoEntity } from '@domain/entities';

@injectable()
export class EquiposApiClient {
    async createEquipo(data: EquipoFijoEntity): Promise<boolean> {
        try {
            const response = await got.post<EquiposResponse>({
                url: `${URL_EQUIPOS}`,
                responseType: 'json',
                resolveBodyOnly: true,
                json: data,
            });
            if (!response.data) return false;
            return true;
        } catch (e) {
            console.error(`No se pudo obtener conectar al servicio de equipos`, e);
            throw new Error(`El equipo no pudo ser registrado`);
        }
    }
}
