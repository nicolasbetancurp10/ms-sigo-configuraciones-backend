import 'reflect-metadata';
import { injectable } from 'inversify';
import got from 'got';
import { EquiposResponse } from './interfaces/EquiposResponse';
import { URL_EQUIPOS } from '@util';
import { EquipoFijoEntity } from '@domain/entities';
import { EquipoMovilEntity } from '@domain/entities/EquipoMovilEntity';

@injectable()
export class EquiposApiClient {
    async createEquipo(data: EquipoFijoEntity | EquipoMovilEntity): Promise<EquiposResponse | null> {
        try {
            const response = await got.post<EquiposResponse>({
                url: `${URL_EQUIPOS}equipo`,
                responseType: 'json',
                resolveBodyOnly: true,
                json: data,
            });
            console.log(response);
            return response;
        } catch (e) {
            console.error(`No se pudo obtener conectar al servicio de equipos`, e);
            throw new Error(`El equipo no pudo ser registrado`);
        }
    }
}
