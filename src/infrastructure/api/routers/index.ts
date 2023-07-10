import { FastifyInstance } from 'fastify';
import { equipoSugeridoRoutter } from './EquipoSugeridoRoutter';
import { equipoFijo, equipoMovil } from './Equipos';
import { equiposEstadoRoutter } from './EquiposEstado';
import { equipoRonderoRoutter } from './EquipoRonderRoutter';

export const initRoutes = async (application: FastifyInstance): Promise<void> => {
    application.get('/equipo-sugerido/inicio/:inicio/fin/:fin/terminal/:terminal', equipoSugeridoRoutter);
    application.post('/equipoFijo', equipoFijo);
    application.post('/equipoMovil', equipoMovil);
    application.post('/equipoRondero', equipoRonderoRoutter);
    application.put('/cambiar-estado', equiposEstadoRoutter);
};
