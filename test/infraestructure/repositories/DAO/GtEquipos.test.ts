import 'reflect-metadata';
import { DEPENDENCY_CONTAINER, TYPES } from '@configuration';
import { PostgresError } from '@domain/exceptions';
import { parseError } from '@util';
import { IEquipoExisting } from '@application/data/in';
import { GtEquiposDAO } from '@infrastructure/repositories';

jest.mock('@configuration', () => ({
    DEPENDENCY_CONTAINER: {
        get: jest.fn(),
    },
    TYPES: {
        GtPostgres: Symbol.for('GtPostgres'),
    },
}));

jest.mock('@util', () => ({
    parseError: jest.fn(),
}));

describe('GtEquiposDAO', () => {
    let dao: GtEquiposDAO;
    const oneMock = jest.fn();
    const getMock = DEPENDENCY_CONTAINER.get as jest.Mock;

    beforeEach(() => {
        jest.clearAllMocks();

        getMock.mockReturnValue({
            one: oneMock,
        });

        dao = new GtEquiposDAO();
    });

    describe('existingEquipo', () => {
        it('debe retornar true cuando el equipo existe', async () => {
            const entity: IEquipoExisting = {
                equipo: 'EQ001',
                terminal: 1,
            };

            oneMock.mockResolvedValue({ exists: true });

            const result = await dao.existingEquipo(entity);

            expect(oneMock).toHaveBeenCalledWith(
                'SELECT EXISTS(Select * from gt_equipos where nombre = $1 and terminal = $2)',
                [entity.equipo, entity.terminal],
            );
            expect(result).toBe(true);
        });

        it('debe retornar false cuando el equipo no existe', async () => {
            const entity: IEquipoExisting = {
                equipo: 'EQ002',
                terminal: 2,
            };

            oneMock.mockResolvedValue({ exists: false });

            const result = await dao.existingEquipo(entity);

            expect(result).toBe(false);
        });

        it('debe lanzar PostgresError cuando ocurre un error en la consulta', async () => {
            const entity: IEquipoExisting = {
                equipo: 'EQ003',
                terminal: 3,
            };

            const dbError = new Error('db error');
            const consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation();

            oneMock.mockRejectedValue(dbError);
            (parseError as jest.Mock).mockReturnValue({
                code: '500',
                message: 'falló postgres',
            });

            await expect(dao.existingEquipo(entity)).rejects.toBeInstanceOf(PostgresError);

            expect(parseError).toHaveBeenCalledWith(dbError);
            expect(consoleErrorSpy).toHaveBeenCalledWith('Error en getAsociado, falló postgres');

            consoleErrorSpy.mockRestore();
        });

        it('debe lanzar PostgresError con code y message vacíos si parseError no retorna valores', async () => {
            const entity: IEquipoExisting = {
                equipo: 'EQ004',
                terminal: 4,
            };

            const dbError = new Error('db error');
            const consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation();

            oneMock.mockRejectedValue(dbError);
            (parseError as jest.Mock).mockReturnValue({
                code: undefined,
                message: undefined,
            });

            await expect(dao.existingEquipo(entity)).rejects.toEqual(new PostgresError('', ''));

            expect(parseError).toHaveBeenCalledWith(dbError);
            expect(consoleErrorSpy).toHaveBeenCalledWith('Error en getAsociado, undefined');

            consoleErrorSpy.mockRestore();
        });
    });

    it('debe obtener la dependencia GtPostgres desde el contenedor', () => {
        expect(getMock).toHaveBeenCalledWith(TYPES.GtPostgres);
    });
});
