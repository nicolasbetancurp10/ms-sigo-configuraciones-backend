import 'reflect-metadata';
import { DEPENDENCY_CONTAINER, TYPES } from '@configuration';
import { ErorresReplicaEntity } from '@domain/entities/ErroresReplicaEntity';
import { TransaccionEntity } from '@domain/entities/TransaccionEntity';
import { AuditoriaDAO } from '@infrastructure/repositories';

jest.mock('@configuration', () => ({
    DEPENDENCY_CONTAINER: {
        get: jest.fn(),
    },
    TYPES: {
        Postgresql: Symbol.for('Postgresql'),
    },
}));

describe('AuditoriaDAO', () => {
    let dao: AuditoriaDAO;

    const oneOrNoneMock = jest.fn();
    const queryMock = jest.fn();
    const getMock = DEPENDENCY_CONTAINER.get as jest.Mock;

    beforeEach(() => {
        jest.clearAllMocks();

        getMock.mockReturnValue({
            oneOrNone: oneOrNoneMock,
            query: queryMock,
        });

        dao = new AuditoriaDAO();
    });

    describe('updateEquipo', () => {
        it('debe insertar la transacción y retornar id_transaccion', async () => {
            const entity = {
                equipo: 'EQ001',
                terminal: 1,
                equipo_fijo: true,
                tabla_equipos: true,
                tabla_gtequipos: false,
                coleccion_widgetdroop: true,
                payload: '{"ok":true}',
                response: '{"status":"success"}',
                tiempo_respuesta: 120,
                usuario: 'nico',
                origen_app: 'app-test',
                accion: 'INSERT',
            } as TransaccionEntity;

            oneOrNoneMock.mockResolvedValue({ id_transaccion: 123 });

            const result = await dao.updateEquipo(entity);

            expect(oneOrNoneMock).toHaveBeenCalledWith(
                `INSERT INTO auditoria.transaccion
            (equipo, terminal, equipo_fijo, tabla_equipos, tabla_gtequipos, coleccion_widgetdroop, payload, response, tiempo_respuesta, usuario, origen_app, accion)
            VALUES($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12) RETURNING id_transaccion;
            `,
                [
                    entity.equipo,
                    entity.terminal,
                    entity.equipo_fijo,
                    entity.tabla_equipos,
                    entity.tabla_gtequipos,
                    entity.coleccion_widgetdroop,
                    entity.payload,
                    entity.response,
                    entity.tiempo_respuesta,
                    entity.usuario,
                    entity.origen_app,
                    entity.accion,
                ],
            );
            expect(result).toBe(123);
        });

        it('debe retornar null cuando ocurre un error al insertar', async () => {
            const consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation();

            const entity = {
                equipo: 'EQ001',
                terminal: 1,
                equipo_fijo: true,
                tabla_equipos: true,
                tabla_gtequipos: false,
                coleccion_widgetdroop: true,
                payload: '{"ok":true}',
                response: '{"status":"success"}',
                tiempo_respuesta: 120,
                usuario: 'nico',
                origen_app: 'app-test',
                accion: 'INSERT',
            } as TransaccionEntity;

            const error = new Error('db error');
            oneOrNoneMock.mockRejectedValue(error);

            const result = await dao.updateEquipo(entity);

            expect(consoleErrorSpy).toHaveBeenCalledWith(error);
            expect(result).toBeNull();

            consoleErrorSpy.mockRestore();
        });
    });

    describe('updateResponseTimeAndTables', () => {
        it('debe actualizar response, tiempo y tabla correctamente', async () => {
            queryMock.mockResolvedValue(undefined);

            await dao.updateResponseTimeAndTables(10, '{"ok":true}', 200, 'tabla_equipos', true);

            expect(queryMock).toHaveBeenCalledWith(
                `UPDATE auditoria.transaccion SET response = $1, tiempo_respuesta = $2, tabla_equipos = true WHERE id_transaccion = $3`,
                ['{"ok":true}', 200, 10],
            );
        });

        it('debe lanzar error cuando falla la actualización', async () => {
            queryMock.mockRejectedValue(new Error('db error'));

            await expect(
                dao.updateResponseTimeAndTables(10, '{"ok":true}', 200, 'tabla_equipos', true),
            ).rejects.toThrow('Error en updateResponseTimeAndTables');
        });
    });

    describe('insertErrorReplica', () => {
        it('debe insertar el error de réplica correctamente', async () => {
            const entity = ErorresReplicaEntity.create({
                id_transaccion: 99,
                equipo: 'EQ001',
                terminal: 1,
                empleado: 'nico',
                tabla: 'auditoria.transaccion',
                repositorio: 'repo-test',
                query: 'INSERT INTO ...',
                error: 'falló inserción',
            });

            queryMock.mockResolvedValue(undefined);

            await dao.insertErrorReplica(entity);

            expect(queryMock).toHaveBeenCalledWith(
                `INSERT INTO auditoria.errores_replica
                (id_transaccion, equipo, terminal, empleado, tabla, repositorio, query, error)
                VALUES($1, $2, $3, $4, $5, $6, $7, $8);
                `,
                [
                    entity.id_transaccion,
                    entity.equipo,
                    entity.terminal,
                    entity.empleado,
                    entity.tabla,
                    entity.repositorio,
                    entity.query,
                    entity.error,
                ],
            );
        });

        it('debe lanzar error cuando falla la inserción del error de réplica', async () => {
            const entity = ErorresReplicaEntity.create({
                id_transaccion: 99,
                equipo: 'EQ001',
                terminal: 1,
                empleado: 'nico',
                tabla: 'auditoria.transaccion',
                repositorio: 'repo-test',
                query: 'INSERT INTO ...',
                error: 'falló inserción',
            });

            queryMock.mockRejectedValue(new Error('db error'));

            await expect(dao.insertErrorReplica(entity)).rejects.toThrow('Error en updateResponseTimeAndTables');
        });
    });

    it('debe obtener la dependencia Postgresql desde el contenedor', () => {
        expect(getMock).toHaveBeenCalledWith(TYPES.Postgresql);
    });
});
