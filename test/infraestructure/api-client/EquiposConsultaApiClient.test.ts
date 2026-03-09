import 'reflect-metadata';
import got from 'got';

import { URL_EQUIPOS_CONSULTA } from '@util';
import { IEquiposEstado } from '@application/data/in';
import { EquiposConsultaApiClient } from '@infrastructure/api-client';
import { APIConsultaEquiposResponse } from '@infrastructure/api-client/equipos-consulta/interfaces/APIConsultaEquiposResponse';

jest.mock('got');

describe('EquiposConsultaApiClient', () => {
    let client: EquiposConsultaApiClient;

    beforeEach(() => {
        client = new EquiposConsultaApiClient();
        jest.clearAllMocks();
    });

    describe('getEquipo', () => {
        it('debe retornar la data cuando el servicio responde correctamente', async () => {
            const data: IEquiposEstado = {
                asociado: 'A001',
                terminal: 1,
                rondero: false,
                codigo_asociacion: 10,
                activo: true,
                usuario: 'nico',
            };

            const apiResponse: APIConsultaEquiposResponse = {
                isError: false,
                data: [
                    {
                        terminal: '1',
                        codigo_equipo: 'EQ001',
                        nombre: 'Equipo 1',
                        codigo_asociacion: 10,
                        nombre_asociacion: 'Aliado',
                        asociado: 'A001',
                        activo: true,
                    },
                ],
                timestamp: '2026-01-01',
            };

            (got.get as jest.Mock).mockResolvedValue(apiResponse);

            const result = await client.getEquipo(data);

            expect(got.get).toHaveBeenCalledWith({
                url:
                    `${URL_EQUIPOS_CONSULTA}equipos/asociaciones?tipo_asociacion=${data.codigo_asociacion}&codigo_asociado=${data.asociado}&terminal=` +
                    data.terminal,
                responseType: 'json',
                resolveBodyOnly: true,
            });

            expect(result).toEqual(apiResponse.data);
        });

        it('debe lanzar error cuando falla el consumo de la API', async () => {
            const data: IEquiposEstado = {
                asociado: 'A001',
                terminal: 1,
                rondero: false,
                codigo_asociacion: 10,
                activo: true,
                usuario: 'nico',
            };

            (got.get as jest.Mock).mockRejectedValue(new Error('API DOWN'));

            await expect(client.getEquipo(data)).rejects.toThrow('Error en el consumo a Api de equipos consulta');

            expect(got.get).toHaveBeenCalled();
        });
    });
});
