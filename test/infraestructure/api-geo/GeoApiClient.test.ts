import 'reflect-metadata';
import got from 'got';
import { GEO_REFERENCIACION } from '@util';
import { GeoApiClient } from '@infrastructure/api-geo/equipos-parametrizacion';
import { IGeoResponse } from '@infrastructure/api-geo/equipos-parametrizacion/interfaces/GeoResponse';
import { AuthTokenProvider } from '@domain/repository/AuthTokenProvider';

jest.mock('got', () => ({
    __esModule: true,
    default: {
        post: jest.fn(),
    },
}));

describe('GeoApiClient', () => {
    let client: GeoApiClient;
    let tokenProviderMock: jest.Mocked<AuthTokenProvider>;

    beforeEach(() => {
        jest.clearAllMocks();

        tokenProviderMock = {
            getToken: jest.fn(),
        } as unknown as jest.Mocked<AuthTokenProvider>;

        client = new GeoApiClient(tokenProviderMock);
    });

    describe('getGeo', () => {
        it('debe retornar la respuesta cuando el servicio responde correctamente', async () => {
            const direccion = 'Calle 123';
            const codigo_dane_ciudad = '05001';
            const token = 'mock-token';

            const apiResponse: IGeoResponse = {
                isError: false,
                data: {
                    longitud: '-75.56359',
                    latitud: '6.25184',
                    subzona: 'Centro',
                    confiabilidad: 'Alta',
                },
                message: 'OK',
                code: '200',
                status: 'success',
            };

            tokenProviderMock.getToken.mockResolvedValue(token);
            (got.post as jest.Mock).mockResolvedValue(apiResponse);

            const result = await client.getGeo(direccion, codigo_dane_ciudad);

            expect(tokenProviderMock.getToken).toHaveBeenCalledTimes(1);
            expect(got.post).toHaveBeenCalledTimes(1);

            const gotCall = (got.post as jest.Mock).mock.calls[0][0];

            expect(gotCall.url).toBe(`${GEO_REFERENCIACION}`);
            expect(gotCall.responseType).toBe('json');
            expect(gotCall.resolveBodyOnly).toBe(true);
            expect(gotCall.json).toEqual({
                direccion,
                codigo_dane_ciudad,
            });

            expect(gotCall.headers).toMatchObject({
                'Content-Type': 'application/json',
                Authorization: `Bearer ${token}`,
                x_client_name: 'cm-maestros-equipos',
            });

            expect(gotCall.headers.x_request_id).toContain('req-maestros-equipos-');
            expect(typeof gotCall.headers.x_timestamp).toBe('string');

            expect(result).toEqual(apiResponse);
        });

        it('debe retornar undefined cuando got responde undefined', async () => {
            tokenProviderMock.getToken.mockResolvedValue('mock-token');
            (got.post as jest.Mock).mockResolvedValue(undefined);

            const result = await client.getGeo('Calle 123', '05001');

            expect(result).toBeUndefined();
        });

        it('debe lanzar error cuando falla el servicio de geo', async () => {
            tokenProviderMock.getToken.mockResolvedValue('mock-token');
            (got.post as jest.Mock).mockRejectedValue(new Error('API DOWN'));

            await expect(client.getGeo('Calle 123', '05001')).rejects.toThrow('Error en el servicio de GEO');

            expect(tokenProviderMock.getToken).toHaveBeenCalledTimes(1);
            expect(got.post).toHaveBeenCalledTimes(1);
        });

        it('debe lanzar error cuando falla la obtencion del token', async () => {
            tokenProviderMock.getToken.mockRejectedValue(new Error('TOKEN DOWN'));

            await expect(client.getGeo('Calle 123', '05001')).rejects.toThrow('Error en el servicio de GEO');

            expect(tokenProviderMock.getToken).toHaveBeenCalledTimes(1);
            expect(got.post).not.toHaveBeenCalled();
        });
    });
});
