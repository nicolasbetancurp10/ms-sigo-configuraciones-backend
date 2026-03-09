import 'reflect-metadata';
import got from 'got';

import type { iEquiposFijos } from '@application/data/in';
import type { IEquipoMovilRemodel } from '@infrastructure/api-Equipos/equipos-parametrizacion';
import { AliadosApiClient } from '@infrastructure/api-client/aliados';
import {
    AliadoResponse,
    APIConsultaAliadosResponse,
    Registros,
} from '@infrastructure/api-client/aliados/interfaces/APIConsultaEquiposResponse';

jest.mock('@util', () => ({
    URL_ALIADOS_ASOCIAR: 'http://mock-api/asociar',
    URL_ALIADOS_CONSULTA: 'http://mock-api/consulta/',
    URL_ALIADOS_ASOCIACION_CAMBIO: 'http://mock-api/cambio',
}));

jest.mock('got', () => ({
    __esModule: true,
    default: {
        get: jest.fn(),
        post: jest.fn(),
        put: jest.fn(),
    },
}));

type GotMock = {
    get: jest.Mock;
    post: jest.Mock;
    put: jest.Mock;
};

const buildEquipoFijo = (overrides: Partial<iEquiposFijos> = {}): iEquiposFijos => ({
    categoria: 1,
    terminal: 44,
    nombre: 'Equipo fijo',
    codigo_droop: 'EQF001',
    usuario_equipo: 'nbetancur',
    fijo_principal: 'SI',
    correo: 'test@test.com',
    codigo_dane: '05001',
    departamento: 'Antioquia',
    ciudad: 'Medellin',
    direccion: 'Calle 123 #45-67',
    activo: true,
    telefono: '3001234567',
    largo: '10',
    ancho: '5',
    alto: '3',
    dane_departamento: '05',
    visualizacion_widget: true,
    origen: 'test',
    horario_detallado: {
        Lunes: {
            veinticuatro_horas: false,
            abierto: true,
            horarios: [{ horaInicio: '08:00', horaFin: '18:00' }],
        },
        Martes: {
            veinticuatro_horas: false,
            abierto: true,
            horarios: [{ horaInicio: '08:00', horaFin: '18:00' }],
        },
        Miercoles: {
            veinticuatro_horas: false,
            abierto: true,
            horarios: [{ horaInicio: '08:00', horaFin: '18:00' }],
        },
        Jueves: {
            veinticuatro_horas: false,
            abierto: true,
            horarios: [{ horaInicio: '08:00', horaFin: '18:00' }],
        },
        Viernes: {
            veinticuatro_horas: false,
            abierto: true,
            horarios: [{ horaInicio: '08:00', horaFin: '18:00' }],
        },
        Sabado: {
            veinticuatro_horas: false,
            abierto: false,
            horarios: [],
        },
        Domingo: {
            veinticuatro_horas: false,
            abierto: false,
            horarios: [],
        },
    },
    aliado: true,
    id_segmento: '7',
    retry: false,
    especializacion: 1,
    scheduler: false,
    id_transaccion: 123,
    ...overrides,
});

const buildEquipoMovil = (overrides: Partial<IEquipoMovilRemodel> = {}): IEquipoMovilRemodel => ({
    id_segmento: '9',
    codigo_droop: 'EQM001',
    nombre: 'Equipo movil',
    terminal: 50,
    usuario_equipo: 'nbetancur',
    ...overrides,
});

describe('AliadosApiClient', () => {
    let client: AliadosApiClient;
    let gotMock: GotMock;

    beforeEach(() => {
        jest.clearAllMocks();
        client = new AliadosApiClient();
        gotMock = got as unknown as GotMock;
    });

    describe('getAliado', () => {
        it('debe retornar los registros cuando el consumo es exitoso', async () => {
            const registros: Registros[] = [
                {
                    nombre: 'Aliado 1',
                    codigo_terminal: 12,
                    nombre_terminal: 'Terminal 12',
                    fecha_creacion: '2026-03-09',
                    estado: true,
                    id_aliado: 100,
                },
            ];

            const response: APIConsultaAliadosResponse = {
                isError: false,
                data: {
                    registros,
                },
                timestamp: '2026-03-09T00:00:00Z',
            };

            gotMock.get.mockResolvedValue(response);

            const result = await client.getAliado('12');

            expect(result).toEqual(registros);
            expect(gotMock.get).toHaveBeenCalledTimes(1);
            expect(gotMock.get).toHaveBeenCalledWith({
                url: 'http://mock-api/consulta/12',
                responseType: 'json',
                resolveBodyOnly: true,
            });
        });

        it('debe lanzar error cuando falla el consumo', async () => {
            gotMock.get.mockRejectedValue(new Error('timeout'));

            await expect(client.getAliado('15')).rejects.toThrow(
                'Error en el consumo a Api de aliados consulta Error: timeout',
            );

            expect(gotMock.get).toHaveBeenCalledTimes(1);
            expect(gotMock.get).toHaveBeenCalledWith({
                url: 'http://mock-api/consulta/15',
                responseType: 'json',
                resolveBodyOnly: true,
            });
        });
    });

    describe('relateAliado', () => {
        it('debe asociar un equipo fijo correctamente', async () => {
            const data = buildEquipoFijo({
                id_segmento: '7',
                codigo_droop: 'EQF001',
                nombre: 'Equipo fijo',
                terminal: 44,
                usuario_equipo: 'nbetancur',
            });

            const response: AliadoResponse = {
                isError: false,
                data: 'ok',
                timestamp: '2026-03-09T00:00:00Z',
            };

            gotMock.post.mockResolvedValue(response);

            const result = await client.relateAliado(data, false);

            expect(result).toEqual(response);
            expect(gotMock.post).toHaveBeenCalledTimes(1);
            expect(gotMock.post).toHaveBeenCalledWith({
                url: 'http://mock-api/asociar',
                responseType: 'json',
                resolveBodyOnly: true,
                json: {
                    id_segmentos: '7',
                    codigo_equipo: 'EQF001',
                    nombre_equipo: 'Equipo fijo',
                    codigo_terminal: 44,
                    usuario: 'nbetancur',
                    tipo_equipo: 'fijo',
                },
            });
        });

        it('debe asociar un equipo movil correctamente', async () => {
            const data = buildEquipoMovil({
                id_segmento: '9',
                codigo_droop: 'EQM001',
                nombre: 'Equipo movil',
                terminal: 50,
                usuario_equipo: 'nbetancur',
            });

            const response: AliadoResponse = {
                isError: false,
                data: 'ok',
                timestamp: '2026-03-09T00:00:00Z',
            };

            gotMock.post.mockResolvedValue(response);

            const result = await client.relateAliado(data, true);

            expect(result).toEqual(response);
            expect(gotMock.post).toHaveBeenCalledTimes(1);
            expect(gotMock.post).toHaveBeenCalledWith({
                url: 'http://mock-api/asociar',
                responseType: 'json',
                resolveBodyOnly: true,
                json: {
                    id_segmentos: '9',
                    codigo_equipo: 'EQM001',
                    nombre_equipo: 'Equipo movil',
                    codigo_terminal: 50,
                    usuario: 'nbetancur',
                    tipo_equipo: 'movil',
                },
            });
        });

        it('debe retornar mensaje de error cuando falla la asociación', async () => {
            const data = buildEquipoFijo({
                id_segmento: '3',
                codigo_droop: 'ERR001',
                nombre: 'Equipo error',
                terminal: 10,
                usuario_equipo: 'nbetancur',
            });

            gotMock.post.mockRejectedValue(new Error('fallo post'));

            const result = await client.relateAliado(data, false);

            expect(result).toBe('Error en el consumo a Api de asociar equipo aliado Error: fallo post');

            expect(gotMock.post).toHaveBeenCalledTimes(1);
            expect(gotMock.post).toHaveBeenCalledWith({
                url: 'http://mock-api/asociar',
                responseType: 'json',
                resolveBodyOnly: true,
                json: {
                    id_segmentos: '3',
                    codigo_equipo: 'ERR001',
                    nombre_equipo: 'Equipo error',
                    codigo_terminal: 10,
                    usuario: 'nbetancur',
                    tipo_equipo: 'fijo',
                },
            });
        });
    });

    describe('editAsociacion', () => {
        it('debe editar la asociación correctamente', async () => {
            const response: AliadoResponse = {
                isError: false,
                data: 'actualizado',
                timestamp: '2026-03-09T00:00:00Z',
            };

            gotMock.put.mockResolvedValue(response);

            const result = await client.editAsociacion('EQ001', 1, 2);

            expect(result).toEqual(response);
            expect(gotMock.put).toHaveBeenCalledTimes(1);
            expect(gotMock.put).toHaveBeenCalledWith({
                url: 'http://mock-api/cambio',
                responseType: 'json',
                resolveBodyOnly: true,
                json: {
                    id_equipo: 'EQ001',
                    id_segmentos_asociado: 1,
                    id_segmentos_asociar: 2,
                },
            });
        });

        it('debe retornar mensaje de error cuando falla la edición', async () => {
            gotMock.put.mockRejectedValue(new Error('fallo put'));

            const result = await client.editAsociacion('EQ002', 5, 8);

            expect(result).toBe('Error en el consumo a API para el cambio de asociación de equipo Error: fallo put');

            expect(gotMock.put).toHaveBeenCalledTimes(1);
            expect(gotMock.put).toHaveBeenCalledWith({
                url: 'http://mock-api/cambio',
                responseType: 'json',
                resolveBodyOnly: true,
                json: {
                    id_equipo: 'EQ002',
                    id_segmentos_asociado: 5,
                    id_segmentos_asociar: 8,
                },
            });
        });
    });
});
