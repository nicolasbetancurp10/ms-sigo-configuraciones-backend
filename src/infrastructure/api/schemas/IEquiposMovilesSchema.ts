import Joi from 'joi';
import { messages } from './util';
import { IEquipoMovil } from '@application/data/in';

export const equipoMovilSchema = Joi.object<IEquipoMovil>({
    nombre: Joi.string().required().messages(messages('nombre')),
    codigo_equipo: Joi.string().required().messages(messages('codigo_equipo')),
    usuario: Joi.string().required().messages(messages('usuario')),
    id_categoria: Joi.number().required().messages(messages('id_categoria')),
    terminal: Joi.number().required().messages(messages('terminal')),
    id_atributos: Joi.array().items(Joi.string()).required().messages(messages('id_atributos')),
    activo: Joi.boolean().required().messages(messages('activo')),
    origen: Joi.string().required().messages(messages('origen')),
    aliado: Joi.boolean().optional().messages(messages('aliado')),
    retry: Joi.boolean().optional().messages(messages('retry')),
    id_segmento: Joi.string().optional().messages(messages('id_segmento')),
    especializacion: Joi.number().optional().messages(messages('especializacion')),
    scheduler: Joi.boolean().optional().messages(messages('scheduler')),
    id_transaccion: Joi.number().integer().optional().messages(messages('id_transaccion')),
});
