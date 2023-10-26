import { EquipoService } from '@application/services';
import { DEPENDENCY_CONTAINER } from '@configuration';
import { FastifyRequest, FastifyReply } from 'fastify';
import { validateData } from '../util';
import { IEquiposRonderos } from '@application/data/in';
import { equipoRonderoSchema } from '../schemas';
import { Result } from '@domain/response';

export const equipoRonderoRoutter = async (req: FastifyRequest, reply: FastifyReply): Promise<FastifyReply | void> => {
    const equipoService = DEPENDENCY_CONTAINER.get(EquipoService);
    const data = validateData<IEquiposRonderos>(equipoRonderoSchema, req.body);
    data.nombre = data.nombre.trim();
    if (data.nombre === '') return reply.send(Result.notOk('El nombre no puede ser vacío.'));
    const response = await equipoService.createEquipoRondero(data);
    return reply.send({ ...response, id: req.id });
};
