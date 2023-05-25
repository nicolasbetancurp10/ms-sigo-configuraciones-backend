import 'reflect-metadata';
import { injectable } from 'inversify';
import got from 'got';
import { TerminalesResponse } from './interfaces/TerminalesResponse';
import { URL_EQUIPOS } from '@util';

@injectable()
export class TerminalesApiClient {
    async getTerminal(_terminal: number): Promise<boolean> {
        try {
            const response = await got.get<TerminalesResponse>({
                url: `${URL_EQUIPOS}`,
                responseType: 'json',
                resolveBodyOnly: true,
            });
            if (!response.data) return false;
            return true;
        } catch (e) {
            console.error(`No se pudo obtener conectar al servicio de terminales`, e);
            throw new Error(`El equipo no pudo ser registrado`);
        }
    }
}
