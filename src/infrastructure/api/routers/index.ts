import { FastifyInstance } from 'fastify';
import { equipoExistenteRoutter, equipoSugeridoRoutter } from './EquipoSugeridoRoutter';
import { editEquipoFijo, equipoFijo, equipoMovil, equipoMovilAliado, equipoRondero } from './Equipos';
import { equiposEstadoRoutter } from './EquiposEstado';
import { equipoRonderoRoutter } from './EquipoRonderRoutter';
import { aliadosRouter } from './AliadosRouter';
import { segmentosRouter } from './SegmentosRouter';
export const initRoutes = async (application: FastifyInstance): Promise<void> => {
    application.get(
        '/equipo-sugerido/inicio/:inicio/fin/:fin/terminal/:terminal',
        equipoSugeridoRoutter,
    );
    application.post('/equipoFijo', equipoFijo);
    application.put('/equipoFijo', editEquipoFijo);
    application.post('/equipoMovil', equipoMovil);
    application.post('/equipoRondero', equipoRonderoRoutter);
    application.put('/cambiar-estado', equiposEstadoRoutter);
    application.get('/aliados', aliadosRouter);
    application.get('/segmentos', segmentosRouter);
    application.put('/equipoRondero', equipoRondero);
    application.put('/equipoMovil', equipoMovilAliado);
    application.get('/equipo-existente', equipoExistenteRoutter);
};
