import 'reflect-metadata';
import { injectable } from 'inversify';
import { URL_ALIADOS_ASOCIAR, URL_ALIADOS_CONSULTA, URL_ALIADOS_ASOCIACION_CAMBIO } from '@util';
import got from 'got';
import { APIConsultaAliadosResponse, Registros } from './interfaces/APIConsultaEquiposResponse';
import { iEquiposFijos } from '@application/data/in';
import { IEquipoMovilRemodel } from '@infrastructure/api-Equipos/equipos-parametrizacion';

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

    async relateAliado(data: iEquiposFijos | IEquipoMovilRemodel, movil: boolean): Promise<any> {
        const body = {
            id_segmentos: data.id_segmento,
            codigo_equipo: data.codigo_droop,
            nombre_equipo: data.nombre,
            codigo_terminal: data.terminal,
            usuario: data.usuario_equipo,
            tipo_equipo: movil ? 'movil' : 'fijo',
        };
        console.log(URL_ALIADOS_ASOCIAR, body);
        try {
            const response = await got.post({
                url: `${URL_ALIADOS_ASOCIAR}`,
                responseType: 'json',
                resolveBodyOnly: true,
                json: body,
            });
            return response;
        } catch (e) {
            throw new Error(`Error en el consumo a Api de asociar equipo aliado ${e}`);
        }
    }

    async editAsociacion(codigo_equipo: string, segmento_actual: number, nuevo_segmento: number): Promise<any> {
        const body = {
            id_equipo : codigo_equipo,
            id_segmentos_asociado : segmento_actual,
            id_segmentos_asociar : nuevo_segmento
        }
        console.log(`${URL_ALIADOS_ASOCIACION_CAMBIO}`)
        console.log(body)
        try {
            const response = await got.put({
                url: `${URL_ALIADOS_ASOCIACION_CAMBIO}`,
                responseType: 'json',
                resolveBodyOnly: true,
                json: body,
            });
            console.log(response)
            return response;
        } catch (e) {
            throw new Error(`Error en el consumo a API para el cambio de asociación de equipo ${e}`);
        }
    }
}
