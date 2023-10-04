import { SegmentosAppService } from '@application/services';
import { DEPENDENCY_CONTAINER } from '@configuration';
import { FastifyRequest, FastifyReply } from 'fastify';
import { validateData } from '../util';
import { ISegmentos } from '@application/data/in';
import { SegmentosSchema } from '../schemas';

export const segmentosRouter = async (req: FastifyRequest, reply: FastifyReply): Promise<FastifyReply | void> => {
    const segmentosService = DEPENDENCY_CONTAINER.get(SegmentosAppService);
    const data = validateData<ISegmentos>(SegmentosSchema, req.query);
    const response = await segmentosService.getSegmentos(data);
    return reply.send({ ...response, id: req.id });
};
