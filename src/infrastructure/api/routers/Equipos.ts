import { EquipoService } from '@application/services';
import { DEPENDENCY_CONTAINER } from '@configuration';
import { FastifyRequest, FastifyReply } from 'fastify';
import { validateData } from '../util';
import { iEquiposFijos } from '@application/data/in';
import { iEquiposFijosSchema } from '../schemas';

export const equipoFijo = async (req: FastifyRequest, reply: FastifyReply): Promise<FastifyReply | void> => {
    const equipoService = DEPENDENCY_CONTAINER.get(EquipoService);
    const data = validateData<iEquiposFijos>(iEquiposFijosSchema, req.body);
    const response = await equipoService.createEquipoFijo(data);
    return reply.send({ ...response, id: req.id });
};
