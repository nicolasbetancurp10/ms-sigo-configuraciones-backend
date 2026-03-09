import got from 'got';
import { EquiposApiMessageResponse } from '@application/data/out/IEquiposMoviles';
import { EquipoEditEntity, EquipoFijoEntity } from '@domain/entities';
import { EquiposRonderosEntity } from '@domain/entities/EquiposRonderosEntity';
import { URL_EQUIPOS } from '@util';
import {
    AsociarYModificarResponse,
    EquiposApiClient,
    EquiposResponse,
    IEquiposRelacionDataIn,
    ResponseDataActivate,
} from '@infrastructure/api-Equipos/equipos-parametrizacion';

jest.mock('got', () => ({
    post: jest.fn(),
    put: jest.fn(),
    patch: jest.fn(),
}));

jest.mock('@util', () => {
    const actual = jest.requireActual('@util');
    return {
        ...actual,
        URL_EQUIPOS: 'http://localhost/',
    };
});

const buildEquipoFijoEntity = (overrides?: Partial<EquipoFijoEntity>): EquipoFijoEntity => {
    return Object.assign(Object.create(EquipoFijoEntity.prototype), {
        codigo_equipo: 'EQ1',
        ...overrides,
    }) as EquipoFijoEntity;
};

const buildEquipoEditEntity = (overrides?: Partial<EquipoEditEntity>): EquipoEditEntity => {
    return Object.assign(Object.create(EquipoEditEntity.prototype), {
        codigo_equipo: 'EQ1',
        ...overrides,
    }) as EquipoEditEntity;
};

const buildEquiposRonderosEntity = (overrides?: Partial<EquiposRonderosEntity>): EquiposRonderosEntity => {
    return Object.assign(Object.create(EquiposRonderosEntity.prototype), {
        codigo_equipo: 'EQ1',
        terminal: 1,
        atributos: ['ATR1'],
        usuario: 'nico',
        id_asociado: 10,
        ...overrides,
    }) as EquiposRonderosEntity;
};

describe('EquiposApiClient', () => {
    let client: EquiposApiClient;

    const postMock = got.post as jest.MockedFunction<typeof got.post>;
    const putMock = got.put as jest.MockedFunction<typeof got.put>;
    const patchMock = got.patch as jest.MockedFunction<typeof got.patch>;

    beforeEach(() => {
        client = new EquiposApiClient();
        jest.clearAllMocks();
    });

    describe('createEquipo', () => {
        it('debe retornar la respuesta cuando el servicio responde', async () => {
            const data = buildEquipoFijoEntity();

            const response: EquiposResponse = {
                isError: false,
                data: 'ok',
            };

            postMock.mockResolvedValue(response);

            const result = await client.createEquipo(data);

            expect(postMock).toHaveBeenCalledWith({
                url: `${URL_EQUIPOS}equipos`,
                responseType: 'json',
                resolveBodyOnly: true,
                json: data,
            });
            expect(result).toEqual(response);
        });

        it('debe retornar null cuando el servicio falla', async () => {
            const data = buildEquipoFijoEntity();
            const error = new Error('fail');

            const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => {
                return undefined;
            });

            postMock.mockRejectedValue(error);

            const result = await client.createEquipo(data);

            expect(consoleSpy).toHaveBeenCalledWith('No se pudo obtener conectar al servicio de equipos', error);
            expect(result).toBeNull();

            consoleSpy.mockRestore();
        });
    });

    describe('asociateEquipo', () => {
        it('debe retornar response.data cuando el servicio responde', async () => {
            const data: IEquiposRelacionDataIn = {
                codigo_equipo: 'EQ1',
                terminal: 1,
                asociado: 'ASOCIADO1',
                codigo_tipo_asociacion: 10,
            };

            const response: AsociarYModificarResponse = {
                isError: false,
                data: 'asociado correctamente',
            };

            postMock.mockResolvedValue(response);

            const result = await client.asociateEquipo(data);

            expect(postMock).toHaveBeenCalledWith({
                url: `${URL_EQUIPOS}equipos/asociaciones`,
                responseType: 'json',
                resolveBodyOnly: true,
                json: data,
            });
            expect(result).toBe('asociado correctamente');
        });

        it('debe retornar null cuando el servicio falla', async () => {
            const data: IEquiposRelacionDataIn = {
                codigo_equipo: 'EQ1',
                terminal: 1,
                asociado: 'ASOCIADO1',
                codigo_tipo_asociacion: 10,
            };

            const error = new Error('fail');

            const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => {
                return undefined;
            });

            postMock.mockRejectedValue(error);

            const result = await client.asociateEquipo(data);

            expect(consoleSpy).toHaveBeenCalledWith('No se pudo obtener conectar al servicio de asociación', error);
            expect(result).toBeNull();

            consoleSpy.mockRestore();
        });
    });

    describe('modifyEquipo', () => {
        it('debe retornar response.data cuando el servicio responde', async () => {
            const data = buildEquipoEditEntity();

            const response: AsociarYModificarResponse = {
                isError: false,
                data: 'modificado',
            };

            putMock.mockResolvedValue(response);

            const result = await client.modifyEquipo(data);

            expect(putMock).toHaveBeenCalledWith({
                url: `${URL_EQUIPOS}equipos`,
                responseType: 'json',
                resolveBodyOnly: true,
                json: data,
            });
            expect(result).toBe('modificado');
        });

        it('debe retornar null cuando el servicio falla', async () => {
            const data = buildEquipoEditEntity();
            const error = new Error('fail');

            const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => {
                return undefined;
            });

            putMock.mockRejectedValue(error);

            const result = await client.modifyEquipo(data);

            expect(consoleSpy).toHaveBeenCalledWith('No se pudo obtener conectar al servicio de modificar', error);
            expect(result).toBeNull();

            consoleSpy.mockRestore();
        });
    });

    describe('modifyEquipoRondero', () => {
        it('debe retornar la respuesta cuando el servicio responde', async () => {
            const data = buildEquiposRonderosEntity();

            const response: EquiposApiMessageResponse = {
                isError: false,
                data: 'ok',
                timestamp: '2026-03-09T01:00:00.000Z',
                cause: '',
            };

            putMock.mockResolvedValue(response);

            const result = await client.modifyEquipoRondero(data);

            expect(putMock).toHaveBeenCalledWith({
                url: `${URL_EQUIPOS}equipos`,
                responseType: 'json',
                resolveBodyOnly: true,
                json: {
                    codigo_equipo: data.codigo_equipo,
                    terminal: data.terminal,
                    atributos: data.atributos,
                },
            });
            expect(result).toEqual(response);
        });

        it('debe retornar null cuando el servicio falla', async () => {
            const data = buildEquiposRonderosEntity();
            const error = new Error('fail');

            const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => {
                return undefined;
            });

            putMock.mockRejectedValue(error);

            const result = await client.modifyEquipoRondero(data);

            expect(consoleSpy).toHaveBeenCalledWith('No se pudo obtener conectar al servicio de modificar', error);
            expect(result).toBeNull();

            consoleSpy.mockRestore();
        });
    });

    describe('changeStateEquipo', () => {
        it('debe retornar response.isError cuando el servicio responde', async () => {
            const response: ResponseDataActivate = {
                isError: false,
                data: {
                    exitosos: 'EQ1,EQ2',
                },
                timestamp: '2026-03-09T01:00:00.000Z',
            };

            patchMock.mockResolvedValue(response);

            const result = await client.changeStateEquipo(1, ['EQ1', 'EQ2'], true, 'nico');

            expect(patchMock).toHaveBeenCalledWith({
                url: `${URL_EQUIPOS}equipos/estados`,
                responseType: 'json',
                resolveBodyOnly: true,
                json: {
                    terminal: 1,
                    codigos_equipos: ['EQ1', 'EQ2'],
                    activo: true,
                    usuario: 'nico',
                },
            });
            expect(result).toBe(false);
        });

        it('debe retornar null cuando el servicio falla', async () => {
            const error = new Error('fail');

            const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => {
                return undefined;
            });

            patchMock.mockRejectedValue(error);

            const result = await client.changeStateEquipo(1, ['EQ1'], true, 'nico');

            expect(consoleSpy).toHaveBeenCalledWith('No se pudo obtener conectar al servicio de modificar', error);
            expect(result).toBeNull();

            consoleSpy.mockRestore();
        });
    });
    describe('modifyEquipoRonderoAsociacion', () => {
        it('debe retornar la respuesta cuando el servicio responde', async () => {
            const data = buildEquiposRonderosEntity({
                terminal: 2,
                id_asociado: '99',
                usuario: 'nico',
            });

            const response: EquiposApiMessageResponse = {
                isError: false,
                data: 'ok',
                timestamp: '2026-03-09T01:00:00.000Z',
                cause: '',
            };

            patchMock.mockResolvedValue(response);

            const result = await client.modifyEquipoRonderoAsociacion(data);

            expect(patchMock).toHaveBeenCalledWith({
                url: `${URL_EQUIPOS}equipos/asociaciones`,
                responseType: 'json',
                resolveBodyOnly: true,
                json: {
                    codigo_equipo: data.codigo_equipo,
                    terminal: data.terminal,
                    codigo_asociado: data.id_asociado,
                    usuario: data.usuario,
                },
            });
            expect(result).toEqual(response);
        });

        it('debe retornar null cuando el servicio falla', async () => {
            const data = buildEquiposRonderosEntity({
                terminal: 2,
                id_asociado: '99',
                usuario: 'nico',
            });

            const error = new Error('fail');

            const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => {
                return undefined;
            });

            patchMock.mockRejectedValue(error);

            const result = await client.modifyEquipoRonderoAsociacion(data);

            expect(consoleSpy).toHaveBeenCalledWith(
                'No se pudo obtener conectar al servicio de modificar asociacion',
                error,
            );
            expect(result).toBeNull();

            consoleSpy.mockRestore();
        });
    });
});
