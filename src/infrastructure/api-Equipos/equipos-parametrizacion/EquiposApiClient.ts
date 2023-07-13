import 'reflect-metadata';
import { injectable } from 'inversify';
import got from 'got';
import { AsociarYModificarResponse, EquiposResponse } from './interfaces/EquiposResponse';
import { URL_EQUIPOS } from '@util';
import { EquipoEditEntity, EquipoFijoEntity } from '@domain/entities';
import { EquipoMovilEntity } from '@domain/entities/EquipoMovilEntity';
import { IEquiposRelacionDataIn } from './interfaces/IAsociarEquipoRequest';

@injectable()
export class EquiposApiClient {
    async createEquipo(data: EquipoFijoEntity | EquipoMovilEntity): Promise<EquiposResponse | null> {
        try {
            console.log('data>', data);
            const response = await got.post<EquiposResponse>({
                url: `${URL_EQUIPOS}equipo`,
                responseType: 'json',
                resolveBodyOnly: true,
                json: data,
            });
            return response;
        } catch (e) {
            console.log('error', e);
            console.error(`No se pudo obtener conectar al servicio de equipos`, e);
            return null;
        }
    }
    async asociateEquipo(data: IEquiposRelacionDataIn): Promise<string | null> {
        try {
            const response = await got.post<AsociarYModificarResponse>({
                url: `${URL_EQUIPOS}relacion`,
                responseType: 'json',
                resolveBodyOnly: true,
                json: data,
            });
            return response.data;
        } catch (e) {
            console.error(`No se pudo obtener conectar al servicio de asociación`, e);
            return null;
        }
    }

    async modifyEquipo(data: EquipoEditEntity): Promise<string | null> {
        try {
            const response = await got.put<AsociarYModificarResponse>({
                url: `${URL_EQUIPOS}equipo`,
                responseType: 'json',
                resolveBodyOnly: true,
                json: data,
            });
            console.log('RESPUESTASERVICIO>>', response);
            return response.data;
        } catch (e) {
            console.error(`No se pudo obtener conectar al servicio de modificar`, e);
            return null;
        }
    }
}
