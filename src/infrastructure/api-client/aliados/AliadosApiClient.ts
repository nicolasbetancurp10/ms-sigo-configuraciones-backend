import 'reflect-metadata';
import { injectable } from 'inversify';
import { URL_ALIADOS_CONSULTA } from '@util';
import got from 'got';
import { APIConsultaAliadosResponse, Registros } from './interfaces/APIConsultaEquiposResponse';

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
}
