import 'reflect-metadata';
import got from 'got';
import { URL_SEGMENTOS_CONSULTA } from '@util';
import { SegmentosApiClient } from '@infrastructure/api-client/segmentos';

jest.mock('got', () => ({
    __esModule: true,
    default: {
        get: jest.fn(),
    },
}));

describe('SegmentosApiClient', () => {
    let client: SegmentosApiClient;

    beforeEach(() => {
        jest.clearAllMocks();
        client = new SegmentosApiClient();
    });

    it('debe retornar response.data cuando el consumo es exitoso', async () => {
        const idAliado = '123';
        const data = [
            {
                id_segmento: 1,
                nombre_segmento: 'Segmento 1',
            },
        ];

        (got.get as jest.Mock).mockResolvedValue({
            data,
        });

        const result = await client.getSegmentos(idAliado);

        expect(got.get).toHaveBeenCalledTimes(1);
        expect(got.get).toHaveBeenCalledWith({
            url: `${URL_SEGMENTOS_CONSULTA}${idAliado}`,
            responseType: 'json',
            resolveBodyOnly: true,
        });
        expect(result).toEqual(data);
    });

    it('debe lanzar error cuando falla el consumo', async () => {
        const idAliado = '123';
        const error = new Error('fallo api');

        (got.get as jest.Mock).mockRejectedValue(error);

        await expect(client.getSegmentos(idAliado)).rejects.toThrow(
            `Error en el consumo a Api de segmentos consulta ${error}`,
        );

        expect(got.get).toHaveBeenCalledTimes(1);
        expect(got.get).toHaveBeenCalledWith({
            url: `${URL_SEGMENTOS_CONSULTA}${idAliado}`,
            responseType: 'json',
            resolveBodyOnly: true,
        });
    });
});
