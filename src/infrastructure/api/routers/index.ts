import { FastifyInstance } from 'fastify';
import { equipoSugeridoRoutter } from './EquipoSugeridoRoutter';

export const initRoutes = async (application: FastifyInstance): Promise<void> => {
    application.get('/equipo-sugerido/inicio/:inicio/fin/:fin/terminal/:terminal/tipo-equipo/:tipo_equipo', equipoSugeridoRoutter);
};
