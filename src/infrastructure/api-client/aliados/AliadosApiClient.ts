import 'reflect-metadata';
import { injectable } from 'inversify';
import { URL_ALIADOS_ASOCIAR, URL_ALIADOS_CONSULTA } from '@util';
import got from 'got';
import { APIConsultaAliadosResponse, Registros } from './interfaces/APIConsultaEquiposResponse';
import { iEquiposFijos } from '@application/data/in';

@injectable()
export class AliadosApiClient {
    async getAliado(terminal: string): Promise<Registros[] | []> {
        try {
            const response = await got.get<APIConsultaAliadosResponse>({
                url: `${URL_ALIADOS_CONSULTA}${terminal}`,
                responseType: 'json',
                resolveBodyOnly: true,
            });
            return response.data.registros;
        } catch (e) {
            throw new Error(`Error en el consumo a Api de aliados consulta ${e}`);
        }
    }

    async relateAliado(data: iEquiposFijos): Promise<any> {
        try {
            const response = await got.post({
                url: `${URL_ALIADOS_ASOCIAR}`,
                responseType: 'json',
                resolveBodyOnly: true,
                json: {
                    id_segmentos: data.id_segmento,
                    codigo_equipo: data.codigo_dane,
                    nombre_equipo: data.nombre,
                    codigo_terminal: data.terminal,
                    usuario: data.usuario_equipo,
                    tipo_equipo: 'fijo',
                },
            });
            console.log(response);
            return response;
        } catch (e) {
            throw new Error(`Error en el consumo a Api de asociar equipo aliado ${e}`);
        }
    }
}
