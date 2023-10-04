import { AliadosAppService } from '@application/services';
import { DEPENDENCY_CONTAINER } from '@configuration';
import { FastifyRequest, FastifyReply } from 'fastify';
import { validateData } from '../util';
import { IAliados } from '@application/data/in';
import { AliadosSchema } from '../schemas';

export const aliadosRouter = async (req: FastifyRequest, reply: FastifyReply): Promise<FastifyReply | void> => {
    const aliadoService = DEPENDENCY_CONTAINER.get(AliadosAppService);
    const data = validateData<IAliados>(AliadosSchema, req.query);
    const response = await aliadoService.getAliado(data);
    return reply.send({ ...response, id: req.id });
};
