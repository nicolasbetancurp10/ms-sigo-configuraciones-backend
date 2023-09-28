import 'reflect-metadata';
import { injectable } from 'inversify';
import got from 'got';
import { AsociarYModificarResponse, EquiposResponse, ResponseDataActivate } from './interfaces/EquiposResponse';
import { URL_ALIADOS_ASOCIACION_CAMBIO, URL_EQUIPOS } from '@util';
import { EquipoEditEntity, EquipoFijoEntity } from '@domain/entities';
import { EquipoMovilEntity } from '@domain/entities/EquipoMovilEntity';
import { IEquiposRelacionDataIn } from './interfaces/IAsociarEquipoRequest';
import { EquiposRonderosEntity } from '@domain/entities/EquiposRonderosEntity';
import { EquipoMovilAliado } from '@application/data/in';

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
            console.log(data.codigo_equipo, data.terminal, data.atributos);
            const response = await got.put<AsociarYModificarResponse>({
                url: `${URL_EQUIPOS}equipo`,
                responseType: 'json',
                resolveBodyOnly: true,
                json: data,
            });
            if(!response.data){
                return 'No hay nada para modificar en equipos.'
            }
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
        console.log(body);
        try {
            const response = await got.put<ResponseDataActivate>({
                url: `${URL_EQUIPOS}equipo/activo`,
                responseType: 'json',
                resolveBodyOnly: true,
                json: body,
            });
            console.log(response);
            return response.isError;
        } catch (e) {
            console.error(`No se pudo obtener conectar al servicio de modificar`, e);
            return null;
        }
    }
    async modifyEquipoRonderoAsociacion(data: EquipoMovilAliado): Promise<string | null | any> {
        try {
            const response = await got.put<any>({
                url: `${URL_ALIADOS_ASOCIACION_CAMBIO}`,
                responseType: 'json',
                resolveBodyOnly: true,
                json: {
                    id_segmentos_asociado: data.id_segmento_antes,
                    id_segmentos_asociar: data.id_segmento,
                    id_equipo: data.codigo_equipo,
                },
            });
            return response;
        } catch (e) {
            console.error(`No se pudo obtener conectar al servicio de modificar asociacion aliado`, e);
            return null;
        }
    }
}
