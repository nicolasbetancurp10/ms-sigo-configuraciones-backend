import { IEquipoSugerido } from '@application/data/in';
import { EquipoService } from '@application/services';
import { DEPENDENCY_CONTAINER } from '@configuration';
import { FastifyRequest, FastifyReply } from 'fastify';
import { validateData } from '../util';
import { equipoSugeridoSchema } from '../schemas';

export const equipoSugeridoRoutter = async (req: FastifyRequest, reply: FastifyReply): Promise<FastifyReply | void> => {
    const equipoService = DEPENDENCY_CONTAINER.get(EquipoService);
    const data = validateData<IEquipoSugerido>(equipoSugeridoSchema, req.params);
    const response = await equipoService.codigoEquipoSuggested(data);
    return reply.send({ ...response, id: req.id });
};
