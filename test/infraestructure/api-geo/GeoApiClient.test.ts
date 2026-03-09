import 'reflect-metadata';
import got from 'got';
import { GEO_REFERENCIACION } from '@util';
import { GeoResponse } from '@infrastructure/api-geo/equipos-parametrizacion/interfaces/GeoResponse';
import { GeoApiClient } from '@infrastructure/api-geo/equipos-parametrizacion';

jest.mock('got');

describe('GeoApiClient', () => {
    let client: GeoApiClient;

    beforeEach(() => {
        client = new GeoApiClient();
        jest.clearAllMocks();
    });

    describe('getGeo', () => {
        it('debe retornar la respuesta cuando el servicio responde correctamente', async () => {
            const direccion = 'Calle 123';
            const codigo_dane_ciudad = '05001';

            const apiResponse: GeoResponse = {
                isError: false,
                response: {
                    longitud: '-75.56359',
                    latitud: '6.25184',
                    zona_postal: '050001',
                    subzona: 'Centro',
                },
                timestamp: '2026-01-01',
            };

            (got.post as jest.Mock).mockResolvedValue(apiResponse);

            const result = await client.getGeo(direccion, codigo_dane_ciudad);

            expect(got.post).toHaveBeenCalledWith({
                url: `${GEO_REFERENCIACION}`,
                responseType: 'json',
                resolveBodyOnly: true,
                json: {
                    direccion,
                    codigo_dane_ciudad,
                    categoria: 2,
                    codigo: '1234',
                    tipo_codigo: 1,
                },
            });

            expect(result).toEqual(apiResponse);
        });

        it('debe retornar undefined cuando la respuesta no tiene response', async () => {
            const direccion = 'Calle 123';
            const codigo_dane_ciudad = '05001';

            const apiResponse = {
                isError: false,
                response: undefined,
                timestamp: '2026-01-01',
            };

            (got.post as jest.Mock).mockResolvedValue(apiResponse);

            const result = await client.getGeo(direccion, codigo_dane_ciudad);

            expect(result).toBeUndefined();
        });

        it('debe lanzar error cuando falla el servicio', async () => {
            (got.post as jest.Mock).mockRejectedValue(new Error('API DOWN'));

            await expect(client.getGeo('Calle 123', '05001')).rejects.toThrow('Error en el servicio de GEO');

            expect(got.post).toHaveBeenCalled();
        });
    });
});
