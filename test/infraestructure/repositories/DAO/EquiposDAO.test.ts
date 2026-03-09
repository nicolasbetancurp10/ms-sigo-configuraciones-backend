import 'reflect-metadata';
import { DEPENDENCY_CONTAINER } from '@configuration';
import { parseError } from '@util';
import { PostgresError } from '@domain/exceptions';
import { EquiposDAO } from '@infrastructure/repositories';

jest.mock('@configuration', () => ({
    DEPENDENCY_CONTAINER: {
        get: jest.fn(),
    },
    TYPES: {
        Postgresql: 'Postgresql',
    },
}));

jest.mock('@util', () => ({
    parseError: jest.fn(),
}));

describe('EquiposDAO', () => {
    let dao: EquiposDAO;

    const dbMock = {
        manyOrNone: jest.fn(),
        oneOrNone: jest.fn(),
        query: jest.fn(),
    };

    beforeEach(() => {
        jest.clearAllMocks();
        (DEPENDENCY_CONTAINER.get as jest.Mock).mockReturnValue(dbMock);
        dao = new EquiposDAO();
    });

    describe('getEquipByTerminal', () => {
        it('debe retornar los codigos convertidos a number', async () => {
            dbMock.manyOrNone.mockResolvedValue([{ codigo_equipo: ' 1 ' }, { codigo_equipo: ' 20 ' }]);

            const result = await dao.getEquipByTerminal(1);

            expect(dbMock.manyOrNone).toHaveBeenCalled();
            expect(result).toEqual([1, 20]);
        });

        it('debe lanzar PostgresError si ocurre error', async () => {
            const error = new Error('db error');

            dbMock.manyOrNone.mockRejectedValue(error);

            (parseError as jest.Mock).mockReturnValue({
                code: '500',
                message: 'error db',
            });

            await expect(dao.getEquipByTerminal(1)).rejects.toBeInstanceOf(PostgresError);
        });
    });

    describe('getAsociado', () => {
        it('debe retornar true si existe', async () => {
            dbMock.manyOrNone.mockResolvedValue([{ nombre: 'eq' }]);

            const result = await dao.getAsociado('1');

            expect(result).toBe(true);
        });

        it('debe retornar false si no existe', async () => {
            dbMock.manyOrNone.mockResolvedValue([]);

            const result = await dao.getAsociado('1');

            expect(result).toBe(false);
        });

        it('debe manejar error', async () => {
            dbMock.manyOrNone.mockRejectedValue(new Error());

            (parseError as jest.Mock).mockReturnValue({
                code: '500',
                message: 'error',
            });

            await expect(dao.getAsociado('1')).rejects.toBeInstanceOf(PostgresError);
        });
    });

    describe('changeEstadoToAllRonderos', () => {
        it('debe ejecutar query con multiples equipos', async () => {
            dbMock.query.mockResolvedValue(undefined);

            await dao.changeEstadoToAllRonderos('1,2,3', true);

            expect(dbMock.query).toHaveBeenCalled();
        });

        it('no debe ejecutar query si items esta vacio', async () => {
            await dao.changeEstadoToAllRonderos('', true);

            expect(dbMock.query).not.toHaveBeenCalled();
        });

        it('debe manejar error', async () => {
            dbMock.query.mockRejectedValue(new Error());

            (parseError as jest.Mock).mockReturnValue({
                code: '500',
                message: 'error',
            });

            await expect(dao.changeEstadoToAllRonderos('1,2', true)).rejects.toBeInstanceOf(PostgresError);
        });
    });

    describe('changeEstadoEquipo', () => {
        it('debe ejecutar update', async () => {
            dbMock.query.mockResolvedValue(undefined);

            await dao.changeEstadoEquipo('EQ1', true);

            expect(dbMock.query).toHaveBeenCalledWith(expect.stringContaining('UPDATE equipos'), [true, 'EQ1']);
        });

        it('debe manejar error', async () => {
            dbMock.query.mockRejectedValue(new Error());

            (parseError as jest.Mock).mockReturnValue({
                code: '500',
                message: 'error',
            });

            await expect(dao.changeEstadoEquipo('EQ1', true)).rejects.toBeInstanceOf(PostgresError);
        });
    });

    describe('getCodigoAsociacion', () => {
        it('debe retornar los codigos', async () => {
            dbMock.query.mockResolvedValue([{ codigo_asociacion: 1 }, { codigo_asociacion: 2 }]);

            const result = await dao.getCodigoAsociacion();

            expect(result).toEqual([1, 2]);
        });

        it('debe manejar error', async () => {
            dbMock.query.mockRejectedValue(new Error());

            (parseError as jest.Mock).mockReturnValue({
                code: '500',
                message: 'error',
            });

            await expect(dao.getCodigoAsociacion()).rejects.toBeInstanceOf(PostgresError);
        });
    });

    describe('getTieneAsociado', () => {
        it('debe retornar true cuando existe', async () => {
            dbMock.oneOrNone.mockResolvedValue({ tiene_asociado: true });

            const result = await dao.getTieneAsociado('EQ1', 1);

            expect(result).toBe(true);
        });

        it('debe retornar null cuando no existe', async () => {
            dbMock.oneOrNone.mockResolvedValue(null);

            const result = await dao.getTieneAsociado('EQ1', 1);

            expect(result).toBeNull();
        });

        it('debe manejar error', async () => {
            dbMock.oneOrNone.mockRejectedValue(new Error());

            (parseError as jest.Mock).mockReturnValue({
                code: '500',
                message: 'error',
            });

            await expect(dao.getTieneAsociado('EQ1', 1)).rejects.toBeInstanceOf(PostgresError);
        });
    });
});
