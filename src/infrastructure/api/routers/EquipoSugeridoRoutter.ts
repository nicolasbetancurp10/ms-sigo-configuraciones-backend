import { IEquipoExisting, IEquipoSugerido } from '@application/data/in';
import { EquipoService } from '@application/services';
import { DEPENDENCY_CONTAINER } from '@configuration';
import { FastifyRequest, FastifyReply } from 'fastify';
import { validateData } from '../util';
import { equipoExistenteSchema, equipoSugeridoSchema } from '../schemas';

export const equipoSugeridoRoutter = async (req: FastifyRequest, reply: FastifyReply): Promise<FastifyReply | void> => {
    const equipoService = DEPENDENCY_CONTAINER.get(EquipoService);
    const data = validateData<IEquipoSugerido>(equipoSugeridoSchema, req.params);
    const response = await equipoService.codigoEquipoSuggested(data);
    return reply.send({ ...response, id: req.id });
};

export const equipoExistenteRoutter = async (
    req: FastifyRequest,
    reply: FastifyReply,
): Promise<FastifyReply | void> => {
    const equipoService = DEPENDENCY_CONTAINER.get(EquipoService);
    const data = validateData<IEquipoExisting>(equipoExistenteSchema, req.query);
    const response = await equipoService.codigoEquipoExisting(data);
    console.log('responsewee', response);
    return reply.send({ ...response, id: req.id });
};
