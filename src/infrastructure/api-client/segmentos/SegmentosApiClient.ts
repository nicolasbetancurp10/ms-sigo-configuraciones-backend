import 'reflect-metadata';
import { injectable } from 'inversify';
import { URL_SEGMENTOS_CONSULTA } from '@util';
import got from 'got';
import { APIConsultaSegmentosResponse, Registros } from './interfaces/APIConsultaSegmentosResponse';

@injectable()
export class SegmentosApiClient {
    async getSegmentos(id_aliado: string): Promise<Registros[] | []> {
        try {
            console.log(`${URL_SEGMENTOS_CONSULTA}${id_aliado}`)
            const response = await got.get<APIConsultaSegmentosResponse>({
                url: `${URL_SEGMENTOS_CONSULTA}${id_aliado}`,
                responseType: 'json',
                resolveBodyOnly: true,
            });
            console.log(URL_SEGMENTOS_CONSULTA);
            return response.data;
        } catch (e) {
            throw new Error(`Error en el consumo a Api de segmentos consulta ${e}`);
        }
    }
}
