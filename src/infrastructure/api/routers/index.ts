import { FastifyInstance } from 'fastify';
import { equipoExistenteRoutter, equipoSugeridoRoutter } from './EquipoSugeridoRoutter';
import { editEquipoFijo, equipoFijo, equipoMovil, equipoMovilAliado, equipoRondero } from './Equipos';
import { equiposEstadoRoutter } from './EquiposEstado';
import { equipoRonderoRoutter } from './EquipoRonderRoutter';
import { aliadosRouter } from './AliadosRouter';
import { segmentosRouter } from './SegmentosRouter';
import {
    getEquipoSugeridoSchema,
    postEquipoFijoSchema,
    putEquipoFijoSchema,
    PostEquipoMovilSchema,
    PostEquipoRonderoSchema,
    PutEquipoMovilSchema,
    PutEquipoRonderoSchema,
    GetSegmentosSchema,
    GetAliadosSchema,
    GetEquipoExistenteSchema,
    PutCambiarEstadoSchema,
} from '../swagger';

export const initRoutes = async (application: FastifyInstance): Promise<void> => {
    application.get(
        '/equipo-sugerido/inicio/:inicio/fin/:fin/terminal/:terminal',
        getEquipoSugeridoSchema,
        equipoSugeridoRoutter,
    );
    application.post('/equipoFijo', postEquipoFijoSchema, equipoFijo);
    application.put('/equipoFijo', putEquipoFijoSchema, editEquipoFijo);
    application.post('/equipoMovil', PostEquipoMovilSchema, equipoMovil);
    application.post('/equipoRondero', PostEquipoRonderoSchema, equipoRonderoRoutter);
    application.put('/cambiar-estado', PutCambiarEstadoSchema, equiposEstadoRoutter);
    application.get('/aliados', GetAliadosSchema, aliadosRouter);
    application.get('/segmentos', GetSegmentosSchema, segmentosRouter);
    application.put('/equipoRondero', PutEquipoRonderoSchema, equipoRondero);
    application.put('/equipoMovil', PutEquipoMovilSchema, equipoMovilAliado);
    application.get('/equipo-existente', GetEquipoExistenteSchema, equipoExistenteRoutter);
};
