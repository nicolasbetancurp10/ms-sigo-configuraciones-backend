import 'reflect-metadata';
import { jest } from '@jest/globals';

const getMock = jest.fn();

type SegmentoApiResponse = {
    id_segmento: number;
    nombre_segmento: string;
    estado: boolean;
    equipos_asociados?: number;
};

const getSegmentosApiMock = jest.fn<Promise<SegmentoApiResponse[]>, [string]>();

jest.mock('@configuration', () => ({
    DEPENDENCY_CONTAINER: {
        get: (...args: unknown[]) => getMock(...args),
    },
}));

jest.mock('@infrastructure/api-client/segmentos', () => {
    class SegmentosApiClient {}
    return { SegmentosApiClient };
});

import { SegmentosApiClient } from '@infrastructure/api-client/segmentos';
import { SegmentosAppService } from '@application/services/SegmentosAppService';

describe('SegmentosAppService', () => {
    beforeEach(() => {
        jest.clearAllMocks();

        getMock.mockImplementation((token: unknown) => {
            if (token === SegmentosApiClient) {
                return {
                    getSegmentos: getSegmentosApiMock,
                };
            }

            return undefined;
        });
    });

    it('debe consultar segmentos con el id_aliado recibido', async () => {
        const service = new SegmentosAppService();
        const emptyResponse: SegmentoApiResponse[] = [];

        getSegmentosApiMock.mockResolvedValue(emptyResponse);

        const result = await service.getSegmentos({ id_aliado: 15 });

        expect(getMock).toHaveBeenCalledWith(SegmentosApiClient);
        expect(getSegmentosApiMock).toHaveBeenCalledWith('id_aliado=15');
        expect(result).toMatchObject({
            isError: false,
            data: [],
        });
    });

    it('debe retornar arreglo vacío cuando el api no devuelve segmentos', async () => {
        const service = new SegmentosAppService();
        const emptyResponse: SegmentoApiResponse[] = [];

        getSegmentosApiMock.mockResolvedValue(emptyResponse);

        const result = await service.getSegmentos({ id_aliado: 1 });

        expect(result).toMatchObject({
            isError: false,
            data: [],
        });
    });

    it('debe remodelar la respuesta del api correctamente', async () => {
        const service = new SegmentosAppService();

        const apiResponse: SegmentoApiResponse[] = [
            {
                id_segmento: 10,
                nombre_segmento: 'Segmento Norte',
                estado: true,
                equipos_asociados: 7,
            },
            {
                id_segmento: 20,
                nombre_segmento: 'Segmento Sur',
                estado: false,
                equipos_asociados: 3,
            },
        ];

        getSegmentosApiMock.mockResolvedValue(apiResponse);

        const result = await service.getSegmentos({ id_aliado: 8 });

        expect(getSegmentosApiMock).toHaveBeenCalledWith('id_aliado=8');
        expect(result).toMatchObject({
            isError: false,
            data: [
                {
                    id: 10,
                    nombre: 'Segmento Norte',
                    segmento: '10-Segmento Norte',
                    estado: true,
                },
                {
                    id: 20,
                    nombre: 'Segmento Sur',
                    segmento: '20-Segmento Sur',
                    estado: false,
                },
            ],
        });
    });

    it('debe eliminar equipos_asociados de los elementos originales', async () => {
        const service = new SegmentosAppService();

        const apiResponse: SegmentoApiResponse[] = [
            {
                id_segmento: 30,
                nombre_segmento: 'Segmento Centro',
                estado: true,
                equipos_asociados: 11,
            },
        ];

        getSegmentosApiMock.mockResolvedValue(apiResponse);

        await service.getSegmentos({ id_aliado: 99 });

        expect(apiResponse[0]).not.toHaveProperty('equipos_asociados');
    });
});
