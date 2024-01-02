import 'reflect-metadata';
import { injectable } from 'inversify';
import { URL_EQUIPOS_CONSULTA } from '@util';
import got from 'got';
import { APIConsultaEquiposResponse, ResponseConsultaEquipos } from './interfaces/APIConsultaEquiposResponse';
import { IEquiposEstado } from '@application/data/in';

@injectable()
export class EquiposConsultaApiClient {
    async getEquipo(data: IEquiposEstado): Promise<ResponseConsultaEquipos[] | []> {
        try {
            const response = await got.get<APIConsultaEquiposResponse>({
                url:
                    `${URL_EQUIPOS_CONSULTA}equipos/asociaciones?tipo_asociacion=${data.codigo_asociacion}&codigo_asociado=${data.asociado}&terminal=` +
                    data.terminal,
                responseType: 'json',
                resolveBodyOnly: true,
            });
            return response.data;
        } catch (e) {
            throw new Error(`Error en el consumo a Api de equipos consulta ${e}`);
        }
    }
}
