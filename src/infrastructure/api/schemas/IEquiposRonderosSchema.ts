import Joi from 'joi';
import { messages } from './util';
import { IEquiposRonderos } from '@application/data/in';

export const equipoRonderoSchema = Joi.object<IEquiposRonderos>({
    nombre: Joi.string().required().messages(messages('nombre')),
    codigo_equipo: Joi.string().required().messages(messages('codigo_equipo')),
    usuario: Joi.string().required().messages(messages('usuario')),
    terminal: Joi.number().required().messages(messages('terminal')),
    asociado: Joi.string().required().messages(messages('asociado')),
    activo: Joi.boolean().required().messages(messages('activo')),
    especializacion: Joi.number().optional().messages(messages('especializacion')),
    scheduler: Joi.boolean().optional().messages(messages('scheduler')),
    id_transaccion: Joi.number().integer().optional().messages(messages('id_transaccion')),
});
