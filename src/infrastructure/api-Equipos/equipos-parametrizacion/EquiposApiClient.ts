import 'reflect-metadata';
import { injectable } from 'inversify';
import got from 'got';
import { AsociarYModificarResponse, EquiposResponse, ResponseDataActivate } from './interfaces/EquiposResponse';
import { URL_EQUIPOS } from '@util';
import { EquipoEditEntity, EquipoFijoEntity } from '@domain/entities';
import { EquipoMovilEntity } from '@domain/entities/EquipoMovilEntity';
import { IEquiposRelacionDataIn } from './interfaces/IAsociarEquipoRequest';
import { EquiposRonderosEntity } from '@domain/entities/EquiposRonderosEntity';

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
            console.log(response)
            return response;
        } catch (e) {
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
            console.log('data>', data);
            const response = await got.put<AsociarYModificarResponse>({
                url: `${URL_EQUIPOS}equipo`,
                responseType: 'json',
                resolveBodyOnly: true,
                json: data,
            });
            return response.data;
        } catch (e) {
            console.error(`No se pudo obtener conectar al servicio de modificar`, e);
            return null;
        }
    }

    async modifyEquipoRondero(data: EquiposRonderosEntity): Promise<string | null | any> {
        try {
            const response = await got.put<any>({
                url: `${URL_EQUIPOS}equipo`,
                responseType: 'json',
                resolveBodyOnly: true,
                json: {
                    codigo_equipo: data.codigo_equipo,
                    terminal: data.terminal,
                    atributos: data.atributos,
                },
            });
            return response;
        } catch (e) {
            console.error(`No se pudo obtener conectar al servicio de modificar`, e);
            return null;
        }
    }

    async changeStateEquipo(terminal: number, codigos_equipos: string[], activo: boolean): Promise<boolean | null> {
        const body = {
            terminal,
            codigos_equipos,
            activo,
        };
        console.log(body)
        try {
            const response = await got.put<ResponseDataActivate>({
                url: `${URL_EQUIPOS}equipo/activo`,
                responseType: 'json',
                resolveBodyOnly: true,
                json: body,
            });
            console.log(response)
            return response.isError;
        } catch (e) {
            console.error(`No se pudo obtener conectar al servicio de modificar`, e);
            return null;
        }
    }
    async modifyEquipoRonderoAsociacion(data: EquiposRonderosEntity): Promise<string | null | any> {
        try {
            const response = await got.put<any>({
                url: `${URL_EQUIPOS}relacion`,
                responseType: 'json',
                resolveBodyOnly: true,
                json: {
                    codigo_equipo: data.codigo_equipo,
                    terminal: data.terminal,
                    codigo_asociado: data.id_asociado,
                    usuario: data.usuario,
                },
            });
            return response;
        } catch (e) {
            console.error(`No se pudo obtener conectar al servicio de modificar asociacion`, e);
            return null;
        }
    }
}
