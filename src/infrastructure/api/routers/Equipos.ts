import { EquipoService } from '@application/services';
import { DEPENDENCY_CONTAINER } from '@configuration';
import { FastifyRequest, FastifyReply } from 'fastify';
import { validateData } from '../util';
import { EquipoMovilAliado, EquipoRondero, IEditEquipos, IEquipoMovil, iEquiposFijos } from '@application/data/in';
import { editEquiposFijosSchema, equipoMovilSchema, iEquiposFijosSchema } from '../schemas';
import { movilModificarSchema, ronderoModificarSchema } from '../schemas/IEquipoRonderoSchema';
import { Result } from '@domain/response';

export const equipoFijo = async (req: FastifyRequest, reply: FastifyReply): Promise<FastifyReply | void> => {
    const equipoService = DEPENDENCY_CONTAINER.get(EquipoService);
    const data = validateData<iEquiposFijos>(iEquiposFijosSchema, req.body);
    data.nombre = data.nombre.trim();
    if (data.nombre === '') return reply.send(Result.notOk('El nombre no puede ser vacío.'));
    const response = await equipoService.createEquipoFijo(data);
    return reply.send({ ...response, id: req.id });
};

export const editEquipoFijo = async (req: FastifyRequest, reply: FastifyReply): Promise<FastifyReply | void> => {
    const equipoService = DEPENDENCY_CONTAINER.get(EquipoService);
    const data = validateData<IEditEquipos>(editEquiposFijosSchema, req.body);
    if (data.nombre) data.nombre = data.nombre.trim();
    if (data.nombre === '') return reply.send(Result.notOk('El nombre no puede ser vacío.'));
    const response = await equipoService.editEquipoFijo(data);
    return reply.send({ ...response, id: req.id });
};

export const equipoMovil = async (req: FastifyRequest, reply: FastifyReply): Promise<FastifyReply | void> => {
    const equipoService = DEPENDENCY_CONTAINER.get(EquipoService);
    const data = validateData<IEquipoMovil>(equipoMovilSchema, req.body);
    data.nombre = data.nombre.trim();
    if (data.nombre === '') return reply.send(Result.notOk('El nombre no puede ser vacío.'));
    const response = await equipoService.createEquipoMovil(data);
    return reply.send({ ...response, id: req.id });
};

export const equipoRondero = async (req: FastifyRequest, reply: FastifyReply): Promise<FastifyReply | void> => {
    const equipoService = DEPENDENCY_CONTAINER.get(EquipoService);
    const data = validateData<EquipoRondero>(ronderoModificarSchema, req.body);
    const response = await equipoService.editEquipoRondero(data);
    return reply.send({ ...response, id: req.id });
};

export const equipoMovilAliado = async (req: FastifyRequest, reply: FastifyReply): Promise<FastifyReply | void> => {
    const equipoService = DEPENDENCY_CONTAINER.get(EquipoService);
    const data = validateData<EquipoMovilAliado>(movilModificarSchema, req.body);
    const response = await equipoService.editEquipoAliadoMovil(data);
    return reply.send({ ...response, id: req.id });
};
