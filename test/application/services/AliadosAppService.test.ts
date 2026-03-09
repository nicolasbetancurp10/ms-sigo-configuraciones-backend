import 'reflect-metadata';
import { jest } from '@jest/globals';

const getMock = jest.fn();
type AliadoApiResponse = {
    id_aliado: number;
    nombre: string;
    estado: boolean;
    codigo_terminal: number;
    nombre_terminal: string;
    fecha_creacion: string;
};
const getAliadoApiMock = jest.fn<Promise<AliadoApiResponse[]>, [string]>();

jest.mock('@configuration', () => ({
    DEPENDENCY_CONTAINER: {
        get: (...args: unknown[]) => getMock(...args),
    },
}));

jest.mock('@infrastructure/api-client/aliados', () => {
    class AliadosApiClient {}
    return { AliadosApiClient };
});

import { AliadosApiClient } from '@infrastructure/api-client/aliados';
import { AliadosAppService } from '@application/services/AliadosAppService';

describe('AliadosAppService', () => {
    beforeEach(() => {
        jest.clearAllMocks();

        getMock.mockImplementation((token: unknown) => {
            if (token === AliadosApiClient) {
                return {
                    getAliado: getAliadoApiMock,
                };
            }

            return undefined;
        });
    });

    it('debe consultar sin terminal cuando no viene en el input', async () => {
        const service = new AliadosAppService();

        getAliadoApiMock.mockResolvedValue([] as never);

        const result = await service.getAliado({});

        expect(getMock).toHaveBeenCalledWith(AliadosApiClient);
        expect(getAliadoApiMock).toHaveBeenCalledWith('');
        expect(result).toMatchObject({
            isError: false,
            data: [],
        });
    });

    it('debe consultar con terminal cuando viene en el input', async () => {
        const service = new AliadosAppService();

        getAliadoApiMock.mockResolvedValue([] as never);

        const result = await service.getAliado({ terminal: 55 });

        expect(getAliadoApiMock).toHaveBeenCalledWith('terminal=55');
        expect(result).toMatchObject({
            isError: false,
            data: [],
        });
    });

    it('debe retornar arreglo vacío cuando el api no devuelve aliados', async () => {
        const service = new AliadosAppService();

        getAliadoApiMock.mockResolvedValue([] as never);

        const result = await service.getAliado({ terminal: 1 });

        expect(result).toMatchObject({
            isError: false,
            data: [],
        });
    });

    it('debe remodelar la respuesta del api correctamente', async () => {
        const service = new AliadosAppService();

        const apiResponse: AliadoApiResponse[] = [
            {
                id_aliado: 10,
                nombre: 'Aliado Norte',
                estado: true,
                codigo_terminal: 7,
                nombre_terminal: 'Medellín',
                fecha_creacion: '2026-03-08',
            },
            {
                id_aliado: 11,
                nombre: 'Aliado Sur',
                estado: false,
                codigo_terminal: 9,
                nombre_terminal: 'Bogotá',
                fecha_creacion: '2026-03-07',
            },
        ];

        getAliadoApiMock.mockResolvedValue(apiResponse);

        const result = await service.getAliado({ terminal: 7 });

        expect(getAliadoApiMock).toHaveBeenCalledWith('terminal=7');
        expect(result).toMatchObject({
            isError: false,
            data: [
                {
                    id: 10,
                    nombre: 'Aliado Norte',
                    aliado: '10-Aliado Norte',
                    estado: true,
                    terminal: 7,
                },
                {
                    id: 11,
                    nombre: 'Aliado Sur',
                    aliado: '11-Aliado Sur',
                    estado: false,
                    terminal: 9,
                },
            ],
        });
    });

    it('debe eliminar nombre_terminal y fecha_creacion de los elementos originales', async () => {
        const service = new AliadosAppService();

        const apiResponse = [
            {
                id_aliado: 25,
                nombre: 'Aliado Centro',
                estado: true,
                codigo_terminal: 3,
                nombre_terminal: 'Cali',
                fecha_creacion: '2026-03-08',
            },
        ];

        getAliadoApiMock.mockResolvedValue(apiResponse);

        await service.getAliado({ terminal: 3 });

        expect(apiResponse[0]).not.toHaveProperty('nombre_terminal');
        expect(apiResponse[0]).not.toHaveProperty('fecha_creacion');
    });
});
