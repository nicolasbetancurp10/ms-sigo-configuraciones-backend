import { jest } from '@jest/globals';
import type { FastifyInstance } from 'fastify';

const equipoExistenteRoutter = jest.fn();
const equipoSugeridoRoutter = jest.fn();
const editEquipoFijo = jest.fn();
const equipoFijo = jest.fn();
const equipoMovil = jest.fn();
const equipoMovilAliado = jest.fn();
const equipoRondero = jest.fn();
const equiposEstadoRoutter = jest.fn();
const equipoRonderoRoutter = jest.fn();
const aliadosRouter = jest.fn();
const segmentosRouter = jest.fn();

jest.mock('../../../src/infrastructure/api/routers/EquipoSugeridoRoutter', () => ({
    __esModule: true,
    equipoExistenteRoutter,
    equipoSugeridoRoutter,
}));

jest.mock('../../../src/infrastructure/api/routers/Equipos', () => ({
    __esModule: true,
    editEquipoFijo,
    equipoFijo,
    equipoMovil,
    equipoMovilAliado,
    equipoRondero,
}));

jest.mock('../../../src/infrastructure/api/routers/EquiposEstado', () => ({
    __esModule: true,
    equiposEstadoRoutter,
}));

jest.mock('../../../src/infrastructure/api/routers/EquipoRonderRoutter', () => ({
    __esModule: true,
    equipoRonderoRoutter,
}));

jest.mock('../../../src/infrastructure/api/routers/AliadosRouter', () => ({
    __esModule: true,
    aliadosRouter,
}));

jest.mock('../../../src/infrastructure/api/routers/SegmentosRouter', () => ({
    __esModule: true,
    segmentosRouter,
}));

import { initRoutes } from '../../../src/infrastructure/api/routers';

describe('initRoutes', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('debe registrar todas las rutas con su metodo, path y handler correspondiente', async () => {
        // Arrange
        const get = jest.fn();
        const post = jest.fn();
        const put = jest.fn();

        const application = {
            get,
            post,
            put,
        } as unknown as FastifyInstance;

        // Act
        const result = initRoutes(application);
        await expect(result).resolves.toBeUndefined();

        // Assert
        expect(get).toHaveBeenCalledTimes(4);
        expect(post).toHaveBeenCalledTimes(3);
        expect(put).toHaveBeenCalledTimes(4);

        expect(get).toHaveBeenNthCalledWith(
            1,
            '/equipo-sugerido/inicio/:inicio/fin/:fin/terminal/:terminal',
            equipoSugeridoRoutter,
        );
        expect(post).toHaveBeenNthCalledWith(1, '/equipoFijo', equipoFijo);
        expect(put).toHaveBeenNthCalledWith(1, '/equipoFijo', editEquipoFijo);
        expect(post).toHaveBeenNthCalledWith(2, '/equipoMovil', equipoMovil);
        expect(post).toHaveBeenNthCalledWith(3, '/equipoRondero', equipoRonderoRoutter);
        expect(put).toHaveBeenNthCalledWith(2, '/cambiar-estado', equiposEstadoRoutter);
        expect(get).toHaveBeenNthCalledWith(2, '/aliados', aliadosRouter);
        expect(get).toHaveBeenNthCalledWith(3, '/segmentos', segmentosRouter);
        expect(put).toHaveBeenNthCalledWith(3, '/equipoRondero', equipoRondero);
        expect(put).toHaveBeenNthCalledWith(4, '/equipoMovil', equipoMovilAliado);
        expect(get).toHaveBeenNthCalledWith(4, '/equipo-existente', equipoExistenteRoutter);
    });
});
