import 'reflect-metadata';
import { jest } from '@jest/globals';

const getMock = jest.fn();

type ApiResult<T> = {
    isError: boolean;
    data: T;
    timestamp?: string;
};

type GeoResponse = {
    response: {
        latitud: string;
        longitud: string;
        zona_postal: string;
        subzona: string;
    };
};

type ExistingEquipoInput = {
    equipo: string;
    terminal: number;
};

type EquipoConsulta = {
    codigo_equipo: string;
    terminal: number;
};

type ErrorCause = {
    cause?: string;
};

const equipoRepositoryMock = {
    getEquipByTerminal: jest.fn<Promise<string[]>, [number]>(),
    getCodigoAsociacion: jest.fn<Promise<number[]>, []>(),
    getAsociado: jest.fn<Promise<boolean>, [string]>(),
    getTieneAsociado: jest.fn<Promise<boolean | null>, [string, number]>(),
};

const gtRepositoryMock = {
    existingEquipo: jest.fn<Promise<boolean>, [ExistingEquipoInput]>(),
};

const geoApiMock = {
    getGeo: jest.fn<Promise<GeoResponse | null>, [string, string]>(),
};

const equiposApiMock = {
    createEquipo: jest.fn<Promise<ApiResult<unknown> | null>, [unknown]>(),
    modifyEquipo: jest.fn<Promise<string | null>, [unknown]>(),
    modifyEquipoRondero: jest.fn<Promise<ApiResult<ErrorCause[]> | null>, [unknown]>(),
    modifyEquipoRonderoAsociacion: jest.fn<Promise<ApiResult<unknown> | null>, [unknown]>(),
    asociateEquipo: jest.fn<Promise<string | null>, [unknown]>(),
    changeStateEquipo: jest.fn<Promise<boolean>, [number, string[], boolean, string]>(),
};

const consultaEquiposApiClientMock = {
    getEquipo: jest.fn<Promise<EquipoConsulta[]>, [unknown]>(),
};

const aliadoApiClientMock = {
    relateAliado: jest.fn<Promise<unknown>, [unknown, boolean]>(),
    editAsociacion: jest.fn<Promise<unknown>, [string, unknown, unknown]>(),
};

const auditoriaRepositoryMock = {
    updateEquipo: jest.fn<Promise<number | null>, [unknown]>(),
    insertErrorReplica: jest.fn<void, [unknown]>(),
};

const filterRangeMock = jest.fn<string[], [string[], number, number]>();
const findFirstCodigoEquipoMock = jest.fn<string | undefined, [string[], number, number]>();

const equipoEditCreateMock = jest.fn<unknown, [unknown]>();
const equipoFijoCreateMock = jest.fn<unknown, [unknown, number, number, string]>();
const equipoRonderoCreateMock = jest.fn<unknown, [unknown]>();
const erroresReplicaCreateMock = jest.fn<unknown, [unknown]>();
const transaccionCreateMock = jest.fn<unknown, [unknown]>();
const equipoMovilCreateMock = jest.fn<unknown, [unknown]>();
const equiposRonderosCreateMock = jest.fn<unknown, [unknown]>();

const remodelMock = jest.fn<unknown, [unknown]>();
const aliadoErrorToStringMock = jest.fn<string, [unknown]>();

jest.mock('@configuration', () => ({
    DEPENDENCY_CONTAINER: {
        get: (...args: unknown[]) => getMock(...args),
    },
    TYPES: {
        EquiposRepository: 'EquiposRepository',
        GtRepository: 'GtRepository',
        AuditoriaRepository: 'AuditoriaRepository',
    },
}));

jest.mock('@domain/services', () => ({
    filterRange: (...args: Parameters<typeof filterRangeMock>) => filterRangeMock(...args),
    findFirstCodigoEquipo: (...args: Parameters<typeof findFirstCodigoEquipoMock>) =>
        findFirstCodigoEquipoMock(...args),
}));

jest.mock('@infrastructure/api-geo/equipos-parametrizacion', () => {
    class GeoApiClient {}
    return { GeoApiClient };
});

jest.mock('@infrastructure/api-Equipos/equipos-parametrizacion', () => {
    class EquiposApiClient {}
    return { EquiposApiClient };
});

jest.mock('@infrastructure/api-client', () => {
    class EquiposConsultaApiClient {}
    return { EquiposConsultaApiClient };
});

jest.mock('@infrastructure/api-client/aliados', () => {
    class AliadosApiClient {}
    return { AliadosApiClient };
});

jest.mock('@domain/entities', () => ({
    EquipoEditEntity: {
        create: (...args: Parameters<typeof equipoEditCreateMock>) => equipoEditCreateMock(...args),
    },
    EquipoFijoEntity: {
        create: (...args: Parameters<typeof equipoFijoCreateMock>) => equipoFijoCreateMock(...args),
    },
    EquipoRonderoEntity: {
        create: (...args: Parameters<typeof equipoRonderoCreateMock>) => equipoRonderoCreateMock(...args),
    },
    ErorresReplicaEntity: {
        create: (...args: Parameters<typeof erroresReplicaCreateMock>) => erroresReplicaCreateMock(...args),
    },
    TransaccionEntity: {
        create: (...args: Parameters<typeof transaccionCreateMock>) => transaccionCreateMock(...args),
    },
}));

jest.mock('@domain/entities/EquipoMovilEntity', () => ({
    EquipoMovilEntity: {
        create: (...args: Parameters<typeof equipoMovilCreateMock>) => equipoMovilCreateMock(...args),
    },
}));

jest.mock('@domain/entities/EquiposRonderosEntity', () => ({
    EquiposRonderosEntity: {
        create: (...args: Parameters<typeof equiposRonderosCreateMock>) => equiposRonderosCreateMock(...args),
    },
}));

jest.mock('@application/util/remodelEquipomovil', () => ({
    remodel: (...args: Parameters<typeof remodelMock>) => remodelMock(...args),
}));

jest.mock('@application/util/helpers', () => ({
    aliadoErrorToString: (...args: Parameters<typeof aliadoErrorToStringMock>) => aliadoErrorToStringMock(...args),
}));

import { TYPES } from '@configuration';
import { GeoApiClient } from '@infrastructure/api-geo/equipos-parametrizacion';
import { EquiposApiClient } from '@infrastructure/api-Equipos/equipos-parametrizacion';
import { EquiposConsultaApiClient } from '@infrastructure/api-client';
import { AliadosApiClient } from '@infrastructure/api-client/aliados';
import { EquipoService } from '@application/services';
import { EquipoMovilAliado, IEditEquipos } from '@application/data/in';

const buildHorarioDia = () => ({
    veinticuatro_horas: false,
    abierto: true,
    horarios: [
        {
            horaInicio: '08:00',
            horaFin: '18:00',
        },
    ],
});

const buildHorario = () => ({
    Lunes: buildHorarioDia(),
    Martes: buildHorarioDia(),
    Miercoles: buildHorarioDia(),
    Jueves: buildHorarioDia(),
    Viernes: buildHorarioDia(),
    Sabado: buildHorarioDia(),
    Domingo: buildHorarioDia(),
});

const buildEquipoFijoData = () => ({
    categoria: 2,
    terminal: 1,
    nombre: 'Equipo fijo',
    codigo_droop: 'EQF001',
    usuario_equipo: 'user1',
    fijo_principal: 'SI',
    correo: 'user@test.com',
    codigo_dane: '05001',
    departamento: 'Antioquia',
    ciudad: 'Medellin',
    direccion: 'Calle 10 # 20-30',
    activo: true,
    telefono: '3001234567',
    largo: '10',
    ancho: '20',
    alto: '30',
    dane_departamento: '05',
    visualizacion_widget: true,
    horario_detallado: buildHorario(),
    origen: 'MIO',
    aliado: false,
    id_segmento: undefined as string | undefined,
    retry: false,
    especializacion: 2,
    scheduler: false,
    id_transaccion: 77,
});

const buildEditEquipoData = (): IEditEquipos => ({
    terminal: 1,
    codigo_equipo: 'EQF001',
    usuario_equipo: 'user1',
    latitud: 0,
    retry: false,
    scheduler: false,
    id_transaccion: 12,
});

const buildEquipoMovilData = () => ({
    nombre: 'Movil 1',
    codigo_equipo: 'MOV001',
    usuario: 'nbetancur',
    id_categoria: 5,
    terminal: 1,
    id_atributos: ['1', '2'],
    activo: true,
    origen: 'MIO',
    aliado: false,
    retry: false,
    id_segmento: undefined as string | undefined,
    especializacion: 1,
    scheduler: false,
    id_transaccion: 10,
});

const buildEquipoRonderoData = () => ({
    nombre: 'Rondero 1',
    codigo_equipo: 'RON001',
    usuario: 'nbetancur',
    terminal: 1,
    asociado: 'ASO1',
    activo: true,
    especializacion: 2,
    scheduler: false,
    id_transaccion: 5,
});

const buildEquipoRonderoEditData = () => ({
    codigo_equipo: 'RON001',
    terminal: 1,
    usuario: 'nbetancur',
    atributos: [
        {
            id_atributo: 1,
            nombre_campo: 'campo',
            valor: 'valor',
            tipo_validacion: 'texto',
        },
    ],
    id_asociado: 'ASO1',
    scheduler: false,
    id_transaccion: 5,
});

const buildEquipoMovilAliadoData = (): EquipoMovilAliado => ({
    codigo_equipo: 'MOV001',
    terminal: 1,
    usuario: 'nbetancur',
    atributos: [
        {
            id_atributo: 1,
            nombre_campo: 'campo',
            valor: 'valor',
            tipo_validacion: 'texto',
        },
    ],
    id_segmento: 20,
    id_segmento_antes: 10,
    retry: false,
    scheduler: false,
    id_transaccion: 9,
});

describe('EquipoService', () => {
    beforeEach(() => {
        jest.clearAllMocks();

        getMock.mockImplementation((token: unknown) => {
            if (token === TYPES.EquiposRepository) return equipoRepositoryMock;
            if (token === TYPES.GtRepository) return gtRepositoryMock;
            if (token === TYPES.AuditoriaRepository) return auditoriaRepositoryMock;
            if (token === GeoApiClient) return geoApiMock;
            if (token === EquiposApiClient) return equiposApiMock;
            if (token === EquiposConsultaApiClient) return consultaEquiposApiClientMock;
            if (token === AliadosApiClient) return aliadoApiClientMock;
            return undefined;
        });

        equipoEditCreateMock.mockImplementation((data) => ({ ...((data as Record<string, unknown>) ?? {}) }));
        equipoFijoCreateMock.mockImplementation((data, latitud, longitud, subzona) => ({
            entity: 'fijo',
            data,
            latitud,
            longitud,
            subzona,
        }));
        equipoRonderoCreateMock.mockImplementation((data) => ({ entity: 'rondero', data }));
        erroresReplicaCreateMock.mockImplementation((data) => ({ entity: 'errorReplica', data }));
        transaccionCreateMock.mockImplementation((data) => ({ entity: 'transaccion', data }));
        equipoMovilCreateMock.mockImplementation((data) => ({ entity: 'movil', data }));
        equiposRonderosCreateMock.mockImplementation((data) => ({ entity: 'equiposRonderos', data }));
        remodelMock.mockImplementation((data) => ({
            remodel: true,
            data,
        }));
        aliadoErrorToStringMock.mockReturnValue('ALIADO_ERROR');

        auditoriaRepositoryMock.updateEquipo.mockResolvedValue(123);
    });

    describe('dataErrors', () => {
        it('debe retornar error si hay valores no numéricos', async () => {
            const service = new EquipoService();

            const result = await service.dataErrors({
                fin: Number('abc'),
                inicio: 1,
                terminal: 2,
            });

            expect(result).toEqual(['Solo se permiten valores numéricos']);
        });

        it('debe retornar error si hay números negativos', async () => {
            const service = new EquipoService();

            const result = await service.dataErrors({
                fin: 10,
                inicio: -1,
                terminal: 2,
            });

            expect(result).toEqual(['No es permitido ingresar números negativos']);
        });

        it('debe retornar error si inicio es mayor que fin', async () => {
            const service = new EquipoService();

            const result = await service.dataErrors({
                fin: 5,
                inicio: 10,
                terminal: 2,
            });

            expect(result).toEqual(['El rango inicio no puede ser mayor al rango fin']);
        });

        it('debe retornar múltiples errores cuando aplican varias validaciones', async () => {
            const service = new EquipoService();

            const result = await service.dataErrors({
                fin: -5,
                inicio: -1,
                terminal: 2,
            });

            expect(result).toEqual([
                'No es permitido ingresar números negativos',
                'El rango inicio no puede ser mayor al rango fin',
            ]);
        });

        it('no debe retornar errores cuando los datos son válidos', async () => {
            const service = new EquipoService();

            const result = await service.dataErrors({
                fin: 10,
                inicio: 1,
                terminal: 2,
            });

            expect(result).toEqual([]);
        });
    });

    describe('codigoEquipoSuggested', () => {
        it('debe retornar notOk cuando dataErrors devuelve errores', async () => {
            const service = new EquipoService();

            const result = await service.codigoEquipoSuggested({
                fin: -1,
                inicio: 5,
                terminal: 1,
            });

            expect(result).toMatchObject({
                isError: true,
                data: ['No es permitido ingresar números negativos', 'El rango inicio no puede ser mayor al rango fin'],
            });
        });

        it('debe retornar null cuando no encuentra código sugerido por comportamiento actual de Result.ok(0)', async () => {
            const service = new EquipoService();

            const equiposTerminal = ['100', '101', '102'];

            equipoRepositoryMock.getEquipByTerminal.mockResolvedValue(equiposTerminal);
            filterRangeMock.mockReturnValue(['100', '101']);
            findFirstCodigoEquipoMock.mockReturnValue(undefined);

            const result = await service.codigoEquipoSuggested({
                fin: 120,
                inicio: 100,
                terminal: 1,
            });

            expect(equipoRepositoryMock.getEquipByTerminal).toHaveBeenCalledWith(1);
            expect(filterRangeMock).toHaveBeenCalledWith(equiposTerminal, 100, 120);
            expect(findFirstCodigoEquipoMock).toHaveBeenCalledWith(['100', '101'], 120, 100);
            expect(result).toMatchObject({
                isError: false,
                data: null,
            });
        });

        it('debe retornar el código sugerido cuando existe', async () => {
            const service = new EquipoService();

            const equiposTerminal = ['100', '101', '102'];

            equipoRepositoryMock.getEquipByTerminal.mockResolvedValue(equiposTerminal);
            filterRangeMock.mockReturnValue(['100', '101']);
            findFirstCodigoEquipoMock.mockReturnValue('103');

            const result = await service.codigoEquipoSuggested({
                fin: 120,
                inicio: 100,
                terminal: 1,
            });

            expect(result).toMatchObject({
                isError: false,
                data: 103,
            });
        });
    });

    describe('codigoEquipoExisting', () => {
        it('debe retornar okBoolean con el valor del repositorio en true', async () => {
            const service = new EquipoService();

            gtRepositoryMock.existingEquipo.mockResolvedValue(true);

            const result = await service.codigoEquipoExisting({
                equipo: 'EQ-1',
                terminal: 1,
            });

            expect(gtRepositoryMock.existingEquipo).toHaveBeenCalledWith({
                equipo: 'EQ-1',
                terminal: 1,
            });
            expect(result).toMatchObject({
                isError: false,
                data: true,
            });
        });

        it('debe retornar okBoolean con el valor del repositorio en false', async () => {
            const service = new EquipoService();

            gtRepositoryMock.existingEquipo.mockResolvedValue(false);

            const result = await service.codigoEquipoExisting({
                equipo: 'EQ-2',
                terminal: 2,
            });

            expect(result).toMatchObject({
                isError: false,
                data: false,
            });
        });
    });

    describe('createEquipoFijo', () => {
        it('debe retornar error si geo no existe', async () => {
            const service = new EquipoService();
            const data = buildEquipoFijoData();

            geoApiMock.getGeo.mockResolvedValue(null);

            const result = await service.createEquipoFijo(data);

            expect(result).toMatchObject({
                isError: true,
                data: [{ field: 'direccion', cause: 'dirección no georreferenciada' }],
            });
        });

        it('debe retornar error si geo devuelve latitud y longitud 0', async () => {
            const service = new EquipoService();
            const data = buildEquipoFijoData();

            geoApiMock.getGeo.mockResolvedValue({
                response: {
                    latitud: '0',
                    longitud: '0',
                    zona_postal: '050001',
                    subzona: 'SZ1',
                },
            });

            const result = await service.createEquipoFijo(data);

            expect(result).toMatchObject({
                isError: true,
                data: [{ field: 'direccion', cause: 'dirección no georreferenciada' }],
            });
        });

        it('debe retornar error si createEquipo devuelve null', async () => {
            const service = new EquipoService();
            const data = buildEquipoFijoData();

            geoApiMock.getGeo.mockResolvedValue({
                response: {
                    latitud: '6.2',
                    longitud: '-75.5',
                    zona_postal: '050001',
                    subzona: 'SZ1',
                },
            });
            equiposApiMock.createEquipo.mockResolvedValue(null);

            const result = await service.createEquipoFijo(data);

            expect(equipoFijoCreateMock).toHaveBeenCalled();
            expect(equiposApiMock.createEquipo).toHaveBeenCalled();
            expect(result).toMatchObject({
                isError: true,
                data: 'No se pudo crear el equipo',
            });
        });

        it('debe retornar error si createEquipo devuelve isError true', async () => {
            const service = new EquipoService();
            const data = buildEquipoFijoData();

            geoApiMock.getGeo.mockResolvedValue({
                response: {
                    latitud: '6.2',
                    longitud: '-75.5',
                    zona_postal: '050001',
                    subzona: 'SZ1',
                },
            });
            equiposApiMock.createEquipo.mockResolvedValue({
                isError: true,
                data: [{ cause: 'fallo' }],
            });

            const result = await service.createEquipoFijo(data);

            expect(result).toMatchObject({
                isError: true,
                data: [{ cause: 'fallo' }],
            });
        });

        it('debe retornar data de createEquipo cuando no es aliado', async () => {
            const service = new EquipoService();
            const data = buildEquipoFijoData();

            geoApiMock.getGeo.mockResolvedValue({
                response: {
                    latitud: '6.2',
                    longitud: '-75.5',
                    zona_postal: '050001',
                    subzona: 'SZ1',
                },
            });
            equiposApiMock.createEquipo.mockResolvedValue({
                isError: false,
                data: 'Equipo creado',
            });

            const result = await service.createEquipoFijo(data);

            expect(result).toMatchObject({
                isError: false,
                data: 'Equipo creado',
            });
        });

        it('debe retornar error si es aliado y no envía id_segmento', async () => {
            const service = new EquipoService();
            const data = {
                ...buildEquipoFijoData(),
                aliado: true,
                id_segmento: undefined,
            };

            geoApiMock.getGeo.mockResolvedValue({
                response: {
                    latitud: '6.2',
                    longitud: '-75.5',
                    zona_postal: '050001',
                    subzona: 'SZ1',
                },
            });
            equiposApiMock.createEquipo.mockResolvedValue({
                isError: false,
                data: 'Equipo creado',
            });

            const result = await service.createEquipoFijo(data);

            expect(result).toMatchObject({
                isError: true,
                data: 'El id_segmento es obligatorio cuando es droop aliado',
            });
        });

        it('debe retornar notOk cuando aliados falla y se registra auditoría con id', async () => {
            const service = new EquipoService();
            const data = {
                ...buildEquipoFijoData(),
                aliado: true,
                id_segmento: '20',
            };

            geoApiMock.getGeo.mockResolvedValue({
                response: {
                    latitud: '6.2',
                    longitud: '-75.5',
                    zona_postal: '050001',
                    subzona: 'SZ1',
                },
            });
            equiposApiMock.createEquipo.mockResolvedValue({
                isError: false,
                data: 'Equipo creado',
            });
            aliadoApiClientMock.relateAliado.mockResolvedValue({
                isError: true,
                data: 'bad',
            });

            const result = await service.createEquipoFijo(data);

            expect(transaccionCreateMock).toHaveBeenCalled();
            expect(auditoriaRepositoryMock.updateEquipo).toHaveBeenCalled();
            expect(erroresReplicaCreateMock).toHaveBeenCalled();
            expect(auditoriaRepositoryMock.insertErrorReplica).toHaveBeenCalled();
            expect(result).toMatchObject({
                isError: true,
                data: 'No se pudo asociar en aliados.',
            });
        });

        it('debe retornar notOkAliado cuando aliados falla y scheduler es true', async () => {
            const service = new EquipoService();
            const data = {
                ...buildEquipoFijoData(),
                aliado: true,
                id_segmento: '20',
                scheduler: true,
            };

            geoApiMock.getGeo.mockResolvedValue({
                response: {
                    latitud: '6.2',
                    longitud: '-75.5',
                    zona_postal: '050001',
                    subzona: 'SZ1',
                },
            });
            equiposApiMock.createEquipo.mockResolvedValue({
                isError: false,
                data: 'Equipo creado',
            });
            aliadoApiClientMock.relateAliado.mockResolvedValue('Error en aliados');

            const result = await service.createEquipoFijo(data);

            expect(result).toMatchObject({
                isError: true,
                data: 'ALIADO_ERROR',
            });
        });

        it('debe retornar éxito cuando retry es true y aliado se asocia correctamente', async () => {
            const service = new EquipoService();
            const data = {
                ...buildEquipoFijoData(),
                aliado: true,
                id_segmento: '20',
                retry: true,
            };

            geoApiMock.getGeo.mockResolvedValue({
                response: {
                    latitud: '6.2',
                    longitud: '-75.5',
                    zona_postal: '050001',
                    subzona: 'SZ1',
                },
            });
            aliadoApiClientMock.relateAliado.mockResolvedValue({
                isError: false,
                data: 'ok',
            });

            const result = await service.createEquipoFijo(data);

            expect(result).toMatchObject({
                isError: false,
                data: 'Equipo asociado con exito',
            });
        });
    });

    describe('editEquipoFijo', () => {
        it('debe delegar en editAsociacion cuando retry viene con segmentos', async () => {
            const service = new EquipoService();
            const spy = jest.spyOn(service, 'editAsociacion').mockResolvedValue({
                isError: false,
                data: 'Asociación modificada con éxito.',
                timestamp: new Date(),
            });

            const result = await service.editEquipoFijo({
                ...buildEditEquipoData(),
                retry: true,
                segmento_actual: 1,
                nuevo_segmento: 2,
            });

            expect(spy).toHaveBeenCalled();
            expect(result).toMatchObject({
                isError: false,
                data: 'Asociación modificada con éxito.',
            });
        });

        it('debe retornar error si viene direccion sin codigo_dane', async () => {
            const service = new EquipoService();

            const result = await service.editEquipoFijo({
                ...buildEditEquipoData(),
                direccion: 'Nueva direccion',
            });

            expect(result).toMatchObject({
                isError: true,
                data: [{ field: 'codigo_dane', cause: 'El codigo_dane es requerido' }],
            });
        });

        it('debe retornar error si geo es null', async () => {
            const service = new EquipoService();

            geoApiMock.getGeo.mockResolvedValue(null);

            const result = await service.editEquipoFijo({
                ...buildEditEquipoData(),
                direccion: 'Nueva direccion',
                codigo_dane: '05001',
            });

            expect(result).toMatchObject({
                isError: true,
                data: [{ field: 'direccion', cause: 'dirección no georreferenciada' }],
            });
        });

        it('debe retornar error si geo devuelve latitud y longitud inválidas', async () => {
            const service = new EquipoService();

            geoApiMock.getGeo.mockResolvedValue({
                response: {
                    latitud: '0',
                    longitud: '0',
                    zona_postal: '050001',
                    subzona: 'SZ1',
                },
            });

            const result = await service.editEquipoFijo({
                ...buildEditEquipoData(),
                direccion: 'Nueva direccion',
                codigo_dane: '05001',
            });

            expect(result).toMatchObject({
                isError: true,
                data: [{ field: 'direccion', cause: 'dirección no georreferenciada' }],
            });
        });

        it('debe retornar error si modifyEquipo devuelve null', async () => {
            const service = new EquipoService();

            equipoEditCreateMock.mockReturnValue({
                codigo_equipo: 'EQF001',
            });
            equiposApiMock.modifyEquipo.mockResolvedValue(null);

            const result = await service.editEquipoFijo({
                ...buildEditEquipoData(),
                nombre: 'Nuevo nombre',
            });

            expect(result).toMatchObject({
                isError: true,
                data: 'El servicio de modificar se encuentra caído',
            });
        });

        it('debe eliminar horario_detallado del entity cuando no existe y retornar éxito si incluye éxito', async () => {
            const service = new EquipoService();

            const equiposEntity: { codigo_equipo: string; horario_detallado?: unknown } = {
                codigo_equipo: 'EQF001',
                horario_detallado: undefined,
            };

            equipoEditCreateMock.mockReturnValue(equiposEntity);
            equiposApiMock.modifyEquipo.mockResolvedValue('Equipo modificado con éxito');

            const result = await service.editEquipoFijo({
                ...buildEditEquipoData(),
                nombre: 'Nuevo nombre',
            });

            expect(equiposEntity).not.toHaveProperty('horario_detallado');
            expect(result).toMatchObject({
                isError: false,
                data: 'Equipo modificado con éxito',
            });
        });

        it('debe retornar resultado de editAsociacion cuando vienen segmentos', async () => {
            const service = new EquipoService();
            const spy = jest.spyOn(service, 'editAsociacion').mockResolvedValue({
                isError: false,
                data: 'Equipo modificado con éxito.',
                timestamp: new Date(),
            });

            const result = await service.editEquipoFijo({
                ...buildEditEquipoData(),
                segmento_actual: 1,
                nuevo_segmento: 2,
            });

            expect(spy).toHaveBeenCalled();
            expect(result).toMatchObject({
                isError: false,
                data: 'Equipo modificado con éxito.',
            });
        });

        it('debe retornar notOk con responseUpdate cuando no contiene éxito', async () => {
            const service = new EquipoService();

            equiposApiMock.modifyEquipo.mockResolvedValue('Fallo modificando');

            const result = await service.editEquipoFijo({
                ...buildEditEquipoData(),
                nombre: 'Nuevo nombre',
            });

            expect(result).toMatchObject({
                isError: true,
                data: 'Fallo modificando',
            });
        });
    });

    describe('editAsociacion', () => {
        it('debe retornar notOk cuando aliados responde isError true', async () => {
            const service = new EquipoService();

            aliadoApiClientMock.editAsociacion.mockResolvedValue({ isError: true, data: 'bad' });

            const result = await service.editAsociacion({
                ...buildEditEquipoData(),
                segmento_actual: 1,
                nuevo_segmento: 2,
            });

            expect(result).toMatchObject({
                isError: true,
                data: 'Error en la modificación de asociación del equipo, solicitar soporte.',
            });
        });

        it('debe retornar notOkAliado cuando aliados devuelve string Error y retry es true', async () => {
            const service = new EquipoService();

            aliadoApiClientMock.editAsociacion.mockResolvedValue('Error de red');

            const result = await service.editAsociacion({
                ...buildEditEquipoData(),
                retry: true,
                segmento_actual: 1,
                nuevo_segmento: 2,
            });

            expect(result).toMatchObject({
                isError: true,
                data: 'Error en la modificación del equipo EQF001-1 en el servicio de asociación. Reintentar.',
            });
        });

        it('debe retornar notOkAliado cuando aliados devuelve string Error y retry es false', async () => {
            const service = new EquipoService();

            aliadoApiClientMock.editAsociacion.mockResolvedValue('Error de red');

            const result = await service.editAsociacion({
                ...buildEditEquipoData(),
                retry: false,
                segmento_actual: 1,
                nuevo_segmento: 2,
            });

            expect(result).toMatchObject({
                isError: true,
                data: 'El servicio para la modificación de la asociación se encuentra caído.',
            });
        });

        it('debe retornar éxito de asociación cuando retry es true', async () => {
            const service = new EquipoService();

            aliadoApiClientMock.editAsociacion.mockResolvedValue({ isError: false, data: 'ok' });

            const result = await service.editAsociacion({
                ...buildEditEquipoData(),
                retry: true,
                segmento_actual: 1,
                nuevo_segmento: 2,
            });

            expect(result).toMatchObject({
                isError: false,
                data: 'Asociación modificada con éxito.',
            });
        });

        it('debe retornar éxito de equipo modificado cuando retry es false', async () => {
            const service = new EquipoService();

            aliadoApiClientMock.editAsociacion.mockResolvedValue({ isError: false, data: 'ok' });

            const result = await service.editAsociacion({
                ...buildEditEquipoData(),
                retry: false,
                segmento_actual: 1,
                nuevo_segmento: 2,
            });

            expect(result).toMatchObject({
                isError: false,
                data: 'Equipo modificado con éxito.',
            });
        });

        it('debe retornar notOkAliado cuando lanza excepción', async () => {
            const service = new EquipoService();

            aliadoApiClientMock.editAsociacion.mockRejectedValue(new Error('boom'));

            const result = await service.editAsociacion({
                ...buildEditEquipoData(),
                segmento_actual: 1,
                nuevo_segmento: 2,
            });

            expect(result).toMatchObject({
                isError: true,
                data: 'Error en la modificación del equipo EQF001-1 en el servicio de asociación. Reintentar.',
            });
        });
    });

    describe('editAsociacionMovil', () => {
        it('debe retornar notOk cuando aliados responde isError true', async () => {
            const service = new EquipoService();

            aliadoApiClientMock.editAsociacion.mockResolvedValue({ isError: true, data: 'bad' });

            const result = await service.editAsociacionMovil(buildEquipoMovilAliadoData());

            expect(result).toMatchObject({
                isError: true,
                data: 'Error en la modificación de asociación del equipo, solicitar soporte.',
            });
        });

        it('debe retornar notOkAliado cuando no hay respuesta y retry es true', async () => {
            const service = new EquipoService();

            aliadoApiClientMock.editAsociacion.mockResolvedValue(null);

            const result = await service.editAsociacionMovil({
                ...buildEquipoMovilAliadoData(),
                retry: true,
            });

            expect(result).toMatchObject({
                isError: true,
                data: 'Error en la modificación del equipo MOV001-1 en el servicio de asociación. Reintentar.',
            });
        });

        it('debe retornar éxito de asociación cuando retry es true', async () => {
            const service = new EquipoService();

            aliadoApiClientMock.editAsociacion.mockResolvedValue({ isError: false, data: 'ok' });

            const result = await service.editAsociacionMovil({
                ...buildEquipoMovilAliadoData(),
                retry: true,
            });

            expect(result).toMatchObject({
                isError: false,
                data: 'Asociación modificada con éxito.',
            });
        });

        it('debe retornar éxito de equipo modificado cuando retry es false', async () => {
            const service = new EquipoService();

            aliadoApiClientMock.editAsociacion.mockResolvedValue({ isError: false, data: 'ok' });

            const result = await service.editAsociacionMovil({
                ...buildEquipoMovilAliadoData(),
                retry: false,
            });

            expect(result).toMatchObject({
                isError: false,
                data: 'Equipo modificado con éxito.',
            });
        });

        it('debe retornar notOkAliado cuando lanza excepción', async () => {
            const service = new EquipoService();

            aliadoApiClientMock.editAsociacion.mockRejectedValue(new Error('boom'));

            const result = await service.editAsociacionMovil(buildEquipoMovilAliadoData());

            expect(result).toMatchObject({
                isError: true,
                data: 'Error en la modificación del equipo MOV001-1 en el servicio de asociación. Reintentar.',
            });
        });
    });

    describe('createEquipoMovil', () => {
        it('debe retornar error si createEquipo devuelve null', async () => {
            const service = new EquipoService();
            const data = buildEquipoMovilData();

            equiposApiMock.createEquipo.mockResolvedValue(null);

            const result = await service.createEquipoMovil(data);

            expect(result).toMatchObject({
                isError: true,
                data: 'No se pudo crear el equipo',
            });
        });

        it('debe retornar error si createEquipo devuelve isError true', async () => {
            const service = new EquipoService();
            const data = buildEquipoMovilData();

            equiposApiMock.createEquipo.mockResolvedValue({
                isError: true,
                data: [{ cause: 'fallo' }],
            });

            const result = await service.createEquipoMovil(data);

            expect(result).toMatchObject({
                isError: true,
                data: [{ cause: 'fallo' }],
            });
        });

        it('debe retornar éxito final cuando no es aliado ni retry', async () => {
            const service = new EquipoService();
            const data = buildEquipoMovilData();

            equiposApiMock.createEquipo.mockResolvedValue({
                isError: false,
                data: 'ok',
            });

            const result = await service.createEquipoMovil(data);

            expect(result).toMatchObject({
                isError: false,
                data: 'Equipo creado con exito',
            });
        });

        it('debe retornar error si es aliado y falta id_segmento', async () => {
            const service = new EquipoService();
            const data = {
                ...buildEquipoMovilData(),
                aliado: true,
                id_segmento: undefined,
            };

            equiposApiMock.createEquipo.mockResolvedValue({
                isError: false,
                data: 'ok',
            });

            const result = await service.createEquipoMovil(data);

            expect(result).toMatchObject({
                isError: true,
                data: 'El id_segmento es obligatorio cuando es movil aliado',
            });
        });

        it('debe retornar error de soporte cuando aliados falla', async () => {
            const service = new EquipoService();
            const data = {
                ...buildEquipoMovilData(),
                aliado: true,
                id_segmento: '20',
            };

            equiposApiMock.createEquipo.mockResolvedValue({
                isError: false,
                data: 'ok',
            });
            aliadoApiClientMock.relateAliado.mockResolvedValue({ isError: true, data: 'bad' });

            const result = await service.createEquipoMovil(data);

            expect(remodelMock).toHaveBeenCalledWith(data);
            expect(result).toMatchObject({
                isError: true,
                data: 'Error en la asociacion del equipo, solicitar soporte',
            });
        });

        it('debe retornar notOkAliado cuando aliados lanza excepción', async () => {
            const service = new EquipoService();
            const data = {
                ...buildEquipoMovilData(),
                aliado: true,
                id_segmento: '20',
            };

            equiposApiMock.createEquipo.mockResolvedValue({
                isError: false,
                data: 'ok',
            });
            aliadoApiClientMock.relateAliado.mockRejectedValue(new Error('boom'));

            const result = await service.createEquipoMovil(data);

            expect(result).toMatchObject({
                isError: true,
                data: 'Error en la asociacion del equipo, reintentar',
            });
        });

        it('debe retornar éxito cuando es aliado y la relación es correcta', async () => {
            const service = new EquipoService();
            const data = {
                ...buildEquipoMovilData(),
                aliado: true,
                id_segmento: '20',
            };

            equiposApiMock.createEquipo.mockResolvedValue({
                isError: false,
                data: 'ok',
            });
            aliadoApiClientMock.relateAliado.mockResolvedValue({ isError: false, data: 'ok' });

            const result = await service.createEquipoMovil(data);

            expect(result).toMatchObject({
                isError: false,
                data: 'Equipo creado con éxito.',
            });
        });

        it('debe retornar error en retry si falta id_segmento', async () => {
            const service = new EquipoService();

            const result = await service.createEquipoMovil({
                ...buildEquipoMovilData(),
                retry: true,
                id_segmento: undefined,
            });

            expect(result).toMatchObject({
                isError: true,
                data: 'El id_segmento es obligatorio cuando es movil aliado',
            });
        });

        it('debe retornar error de soporte en retry cuando aliados falla', async () => {
            const service = new EquipoService();

            aliadoApiClientMock.relateAliado.mockResolvedValue({ isError: true, data: 'bad' });

            const result = await service.createEquipoMovil({
                ...buildEquipoMovilData(),
                retry: true,
                id_segmento: '20',
            });

            expect(result).toMatchObject({
                isError: true,
                data: 'Error en la asociacion del equipo, solicitar soporte',
            });
        });

        it('debe retornar notOkAliado en retry cuando aliados lanza excepción', async () => {
            const service = new EquipoService();

            aliadoApiClientMock.relateAliado.mockRejectedValue(new Error('boom'));

            const result = await service.createEquipoMovil({
                ...buildEquipoMovilData(),
                retry: true,
                id_segmento: '20',
            });

            expect(result).toMatchObject({
                isError: true,
                data: 'Error en la asociacion del equipo, reintentar',
            });
        });

        it('debe retornar éxito en retry cuando aliados responde bien', async () => {
            const service = new EquipoService();

            aliadoApiClientMock.relateAliado.mockResolvedValue({ isError: false, data: 'ok' });

            const result = await service.createEquipoMovil({
                ...buildEquipoMovilData(),
                retry: true,
                id_segmento: '20',
            });

            expect(result).toMatchObject({
                isError: false,
                data: 'Equipo asociado con exito',
            });
        });
    });

    describe('editEquipoRondero', () => {
        it('debe retornar error si modifyEquipoRondero devuelve null', async () => {
            const service = new EquipoService();

            equiposApiMock.modifyEquipoRondero.mockResolvedValue(null);

            const result = await service.editEquipoRondero(buildEquipoRonderoEditData());

            expect(result).toMatchObject({
                isError: true,
                data: 'Error en la actulizacion de rondero por servicio caido ',
            });
        });

        it('debe retornar error si modifyEquipoRondero devuelve isError true', async () => {
            const service = new EquipoService();

            equiposApiMock.modifyEquipoRondero.mockResolvedValue({
                isError: true,
                data: [{ cause: 'fallo' }],
            });

            const result = await service.editEquipoRondero(buildEquipoRonderoEditData());

            expect(result).toMatchObject({
                isError: true,
                data: [{ cause: 'fallo' }],
            });
        });

        it('debe retornar error si modifyEquipoRonderoAsociacion devuelve null', async () => {
            const service = new EquipoService();

            equiposApiMock.modifyEquipoRondero.mockResolvedValue({
                isError: false,
                data: [],
            });
            equiposApiMock.modifyEquipoRonderoAsociacion.mockResolvedValue(null);

            const result = await service.editEquipoRondero(buildEquipoRonderoEditData());

            expect(result).toMatchObject({
                isError: true,
                data: 'Error en la actulizacion de rondero por servicio caido ',
            });
        });

        it('debe retornar error si modifyEquipoRonderoAsociacion devuelve isError true', async () => {
            const service = new EquipoService();

            equiposApiMock.modifyEquipoRondero.mockResolvedValue({
                isError: false,
                data: [],
            });
            equiposApiMock.modifyEquipoRonderoAsociacion.mockResolvedValue({
                isError: true,
                data: [{ cause: 'fallo asoc' }],
            });

            const result = await service.editEquipoRondero(buildEquipoRonderoEditData());

            expect(result).toMatchObject({
                isError: true,
                data: [{ cause: 'fallo asoc' }],
            });
        });

        it('debe retornar éxito al finalizar', async () => {
            const service = new EquipoService();

            equiposApiMock.modifyEquipoRondero.mockResolvedValue({
                isError: false,
                data: [],
            });
            equiposApiMock.modifyEquipoRonderoAsociacion.mockResolvedValue({
                isError: false,
                data: [],
            });

            const result = await service.editEquipoRondero(buildEquipoRonderoEditData());

            expect(result).toMatchObject({
                isError: false,
                data: 'Equipo modificado con exito',
            });
        });
    });

    describe('editEquipoAliadoMovil', () => {
        it('debe delegar en editAsociacionMovil cuando retry viene con segmentos', async () => {
            const service = new EquipoService();
            const spy = jest.spyOn(service, 'editAsociacionMovil').mockResolvedValue({
                isError: false,
                data: 'Asociación modificada con éxito.',
                timestamp: new Date(),
            });

            const result = await service.editEquipoAliadoMovil({
                ...buildEquipoMovilAliadoData(),
                retry: true,
            });

            expect(spy).toHaveBeenCalled();
            expect(result).toMatchObject({
                isError: false,
                data: 'Asociación modificada con éxito.',
            });
        });

        it('debe retornar error si modifyEquipoRondero devuelve null', async () => {
            const service = new EquipoService();

            equiposApiMock.modifyEquipoRondero.mockResolvedValue(null);

            const result = await service.editEquipoAliadoMovil(buildEquipoMovilAliadoData());

            expect(result).toMatchObject({
                isError: true,
                data: 'Error en la actualización del equipo por servicio caído.',
            });
        });

        it('debe retornar el firstCause cuando nombre viene vacío', async () => {
            const service = new EquipoService();

            equiposApiMock.modifyEquipoRondero.mockResolvedValue({
                isError: true,
                data: [{ cause: 'El nombre del equipo no puede ser vacío.' }],
            });

            const result = await service.editEquipoAliadoMovil(buildEquipoMovilAliadoData());

            expect(result).toMatchObject({
                isError: true,
                data: 'El nombre del equipo no puede ser vacío.',
            });
        });

        it('debe retornar error genérico cuando modifyEquipoRondero falla con otra causa', async () => {
            const service = new EquipoService();

            equiposApiMock.modifyEquipoRondero.mockResolvedValue({
                isError: true,
                data: [{ cause: 'Otra causa' }],
            });

            const result = await service.editEquipoAliadoMovil(buildEquipoMovilAliadoData());

            expect(result).toMatchObject({
                isError: true,
                data: 'Error en la modificación de asociación del equipo, solicitar soporte.',
            });
        });

        it('debe retornar notOkAliado cuando editAsociacionMovil no devuelve respuesta', async () => {
            const service = new EquipoService();
            jest.spyOn(service, 'editAsociacionMovil').mockResolvedValue(undefined as never);

            equiposApiMock.modifyEquipoRondero.mockResolvedValue({
                isError: false,
                data: [],
            });

            const result = await service.editEquipoAliadoMovil(buildEquipoMovilAliadoData());

            expect(result).toMatchObject({
                isError: true,
                data: 'Error en la modificación de asociación del equipo, reintentar',
            });
        });

        it('debe retornar la respuesta cuando editAsociacionMovil devuelve error', async () => {
            const service = new EquipoService();
            jest.spyOn(service, 'editAsociacionMovil').mockResolvedValue({
                isError: true,
                data: 'Error asociación',
                timestamp: new Date(),
            });

            equiposApiMock.modifyEquipoRondero.mockResolvedValue({
                isError: false,
                data: [],
            });

            const result = await service.editEquipoAliadoMovil(buildEquipoMovilAliadoData());

            expect(result).toMatchObject({
                isError: true,
                data: 'Error asociación',
            });
        });

        it('debe retornar éxito al finalizar', async () => {
            const service = new EquipoService();
            jest.spyOn(service, 'editAsociacionMovil').mockResolvedValue({
                isError: false,
                data: 'ok',
                timestamp: new Date(),
            });

            equiposApiMock.modifyEquipoRondero.mockResolvedValue({
                isError: false,
                data: [],
            });

            const result = await service.editEquipoAliadoMovil(buildEquipoMovilAliadoData());

            expect(result).toMatchObject({
                isError: false,
                data: 'Equipo modificado con exito',
            });
        });
    });

    describe('createEquipoRondero', () => {
        it('debe delegar en asociateEquipo cuando getTieneAsociado devuelve true', async () => {
            const service = new EquipoService();
            const spy = jest.spyOn(service, 'asociateEquipo').mockResolvedValue({
                isError: false,
                data: { message: 'ok', retry: false },
                timestamp: new Date(),
            });

            equipoRepositoryMock.getTieneAsociado.mockResolvedValue(true);

            const result = await service.createEquipoRondero(buildEquipoRonderoData());

            expect(spy).toHaveBeenCalled();
            expect(result).toMatchObject({
                isError: false,
                data: { message: 'ok', retry: false },
            });
        });

        it('debe retornar error cuando getTieneAsociado devuelve false', async () => {
            const service = new EquipoService();

            equipoRepositoryMock.getTieneAsociado.mockResolvedValue(false);

            const result = await service.createEquipoRondero(buildEquipoRonderoData());

            expect(result).toMatchObject({
                isError: true,
                data: [
                    {
                        field: 'codigo_equipo',
                        cause: 'El equipo RON001 ya existe y no es un equipo rondero',
                        retry: false,
                    },
                ],
            });
        });

        it('debe retornar error cuando createEquipo devuelve null', async () => {
            const service = new EquipoService();

            equipoRepositoryMock.getTieneAsociado.mockResolvedValue(null);
            equiposApiMock.createEquipo.mockResolvedValue(null);

            const result = await service.createEquipoRondero(buildEquipoRonderoData());

            expect(result).toMatchObject({
                isError: true,
                data: [
                    {
                        cause: 'Problemas en el servicio de registrar equipos, servicio caído',
                        retry: true,
                    },
                ],
            });
        });

        it('debe retornar error cuando createEquipo devuelve isError true', async () => {
            const service = new EquipoService();

            equipoRepositoryMock.getTieneAsociado.mockResolvedValue(null);
            equiposApiMock.createEquipo.mockResolvedValue({
                isError: true,
                data: [{ cause: 'fallo' }],
            });

            const result = await service.createEquipoRondero(buildEquipoRonderoData());

            expect(result).toMatchObject({
                isError: true,
                data: [
                    {
                        cause: 'error en la creación del equipo RON001-1: [{"cause":"fallo"}]',
                        retry: false,
                    },
                ],
            });
        });

        it('debe retornar mensaje de equipo creado con éxito cuando se asocia correctamente', async () => {
            const service = new EquipoService();
            const spy = jest.spyOn(service, 'asociateEquipo').mockResolvedValue({
                isError: false,
                data: { message: 'asociado', retry: false },
                timestamp: new Date(),
            });

            equipoRepositoryMock.getTieneAsociado.mockResolvedValue(null);
            equiposApiMock.createEquipo.mockResolvedValue({
                isError: false,
                data: 'ok',
            });

            const result = await service.createEquipoRondero(buildEquipoRonderoData());

            expect(spy).toHaveBeenCalled();
            expect(result).toMatchObject({
                isError: false,
                data: { message: 'Equipo creado con éxito', retry: false },
            });
        });

        it('debe retornar el error de asociación cuando asociateEquipo falla', async () => {
            const service = new EquipoService();
            const spy = jest.spyOn(service, 'asociateEquipo').mockResolvedValue({
                isError: true,
                data: [{ cause: 'fallo asociación', retry: false }],
                timestamp: new Date(),
            });

            equipoRepositoryMock.getTieneAsociado.mockResolvedValue(null);
            equiposApiMock.createEquipo.mockResolvedValue({
                isError: false,
                data: 'ok',
            });

            const result = await service.createEquipoRondero(buildEquipoRonderoData());

            expect(spy).toHaveBeenCalled();
            expect(result).toMatchObject({
                isError: true,
                data: [{ cause: 'fallo asociación', retry: false }],
            });
        });
    });

    describe('asociateEquipo', () => {
        it('debe retornar éxito cuando la respuesta incluye correctamente', async () => {
            const service = new EquipoService();

            equiposApiMock.asociateEquipo.mockResolvedValue('Asociado correctamente');

            const result = await service.asociateEquipo(buildEquipoRonderoData());

            expect(equiposApiMock.asociateEquipo).toHaveBeenCalledWith({
                codigo_equipo: 'RON001',
                terminal: 1,
                asociado: 'ASO1-1',
                codigo_tipo_asociacion: 1,
                usuario: 'nbetancur',
            });
            expect(result).toMatchObject({
                isError: false,
                data: { message: 'Asociado correctamente', retry: false },
            });
        });

        it('debe retornar error reintentar cuando no hay respuesta', async () => {
            const service = new EquipoService();

            equiposApiMock.asociateEquipo.mockResolvedValue(null);

            const result = await service.asociateEquipo(buildEquipoRonderoData());

            expect(result).toMatchObject({
                isError: true,
                data: [
                    {
                        cause: 'Error en la asociación del equipo, servicio caído, reintentar',
                        retry: true,
                    },
                ],
            });
        });

        it('debe retornar código equipo en uso cuando la respuesta indica asociación existente', async () => {
            const service = new EquipoService();

            equiposApiMock.asociateEquipo.mockResolvedValue('ya tiene una asociacion');

            const result = await service.asociateEquipo(buildEquipoRonderoData());

            expect(result).toMatchObject({
                isError: true,
                data: [
                    {
                        field: 'codigo_equipo',
                        cause: 'Código equipo en uso',
                        retry: false,
                    },
                ],
            });
        });

        it('debe retornar error de soporte cuando la respuesta no es null ni éxito', async () => {
            const service = new EquipoService();

            equiposApiMock.asociateEquipo.mockResolvedValue('fallo desconocido');

            const result = await service.asociateEquipo(buildEquipoRonderoData());

            expect(result).toMatchObject({
                isError: true,
                data: [
                    {
                        cause: 'Error en la asociación del equipo, solicitar soporte',
                        retry: false,
                    },
                ],
            });
        });
    });

    describe('changeEstadoEquipo', () => {
        it('debe retornar error si el código de asociación no es válido', async () => {
            const service = new EquipoService();

            equipoRepositoryMock.getCodigoAsociacion.mockResolvedValue([10, 20]);

            const result = await service.changeEstadoEquipo({
                asociado: 'ASO1',
                terminal: 1,
                rondero: false,
                codigo_asociacion: 99,
                activo: true,
                usuario: 'nbetancur',
            });

            expect(result).toMatchObject({
                isError: true,
                data: 'El código de asociación no es válido',
            });
        });

        it('debe retornar error si no existe el asociado', async () => {
            const service = new EquipoService();

            equipoRepositoryMock.getCodigoAsociacion.mockResolvedValue([10, 20]);
            equipoRepositoryMock.getAsociado.mockResolvedValue(false);

            const result = await service.changeEstadoEquipo({
                asociado: 'ASO1',
                terminal: 1,
                rondero: false,
                codigo_asociacion: 10,
                activo: true,
                usuario: 'nbetancur',
            });

            expect(equipoRepositoryMock.getAsociado).toHaveBeenCalledWith('ASO1-1');
            expect(result).toMatchObject({
                isError: true,
                data: 'No existe ningún equipo con asociación al código ASO1-1',
            });
        });

        it('debe cambiar el estado de un equipo no rondero', async () => {
            const service = new EquipoService();

            equipoRepositoryMock.getCodigoAsociacion.mockResolvedValue([10, 20]);
            equipoRepositoryMock.getAsociado.mockResolvedValue(true);
            equiposApiMock.changeStateEquipo.mockResolvedValue(false);

            const result = await service.changeEstadoEquipo({
                asociado: 'ASO1',
                terminal: 1,
                rondero: false,
                codigo_asociacion: 10,
                activo: true,
                usuario: 'nbetancur',
            });

            expect(equiposApiMock.changeStateEquipo).toHaveBeenCalledWith(1, ['ASO1'], true, 'nbetancur');
            expect(result).toMatchObject({
                isError: false,
                data: 'Estado actualizado exitosamente del equipo ASO1',
            });
        });

        it('debe retornar error cuando falla el cambio de estado de un equipo no rondero', async () => {
            const service = new EquipoService();

            equipoRepositoryMock.getCodigoAsociacion.mockResolvedValue([10]);
            equipoRepositoryMock.getAsociado.mockResolvedValue(true);
            equiposApiMock.changeStateEquipo.mockResolvedValue(true);

            const result = await service.changeEstadoEquipo({
                asociado: 'ASO1',
                terminal: 1,
                rondero: false,
                codigo_asociacion: 10,
                activo: false,
                usuario: 'nbetancur',
            });

            expect(result).toMatchObject({
                isError: true,
                data: 'Error cambiando el estado de los equipos en parametrizacion',
            });
        });

        it('debe cambiar el estado del rondero y sus asociados', async () => {
            const service = new EquipoService();

            equipoRepositoryMock.getCodigoAsociacion.mockResolvedValue([10]);
            equipoRepositoryMock.getAsociado.mockResolvedValue(true);
            consultaEquiposApiClientMock.getEquipo.mockResolvedValue([
                { codigo_equipo: 'EQ1', terminal: 1 },
                { codigo_equipo: 'EQ2', terminal: 1 },
            ]);
            equiposApiMock.changeStateEquipo.mockResolvedValue(false);

            const result = await service.changeEstadoEquipo({
                asociado: 'ASO1',
                terminal: 1,
                rondero: true,
                codigo_asociacion: 10,
                activo: true,
                usuario: 'nbetancur',
            });

            expect(consultaEquiposApiClientMock.getEquipo).toHaveBeenCalledWith({
                asociado: 'ASO1',
                terminal: 1,
                rondero: true,
                codigo_asociacion: 10,
                activo: true,
                usuario: 'nbetancur',
            });

            expect(equiposApiMock.changeStateEquipo).toHaveBeenCalledWith(1, ['EQ1', 'EQ2', 'ASO1'], true, 'nbetancur');

            expect(result).toMatchObject({
                isError: false,
                data: 'Estado actualizado exitosamente del equipo ASO1 y sus 2 asociados',
            });
        });
    });
});
