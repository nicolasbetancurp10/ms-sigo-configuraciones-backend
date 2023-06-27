import { EquipoService } from '@application/services';
import { DEPENDENCY_CONTAINER } from '@configuration';
import { FastifyRequest, FastifyReply } from 'fastify';
import { validateData } from '../util';
import { IEquiposEstado } from '@application/data/in';
import { EquipoEstadoSchema } from '../schemas';

export const equiposEstadoRoutter = async (req: FastifyRequest, reply: FastifyReply): Promise<FastifyReply | void> => {
    const equipoService = DEPENDENCY_CONTAINER.get(EquipoService);
    const data = validateData<IEquiposEstado>(EquipoEstadoSchema, req.body);
    const response = await equipoService.changeEstadoEquipo(data);
    return reply.send({ ...response, id: req.id });
};
