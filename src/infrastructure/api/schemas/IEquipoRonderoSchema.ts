import Joi from 'joi';
import { messages } from './util';
import { EquipoMovilAliado, EquipoRondero } from '@application/data/in';

export const atributoSchema = Joi.object({
    id_atributo: Joi.number().required().messages(messages('id_atributo')),
    nombre_campo: Joi.string().required().messages(messages('nombre_campo')),
    valor: Joi.string().required().messages(messages('valor')),
    tipo_validacion: Joi.string().required().messages(messages('tipo_validacion')),
});

export const ronderoModificarSchema = Joi.object<EquipoRondero>({
    codigo_equipo: Joi.string().required().messages(messages('codigo_equipo')),
    terminal: Joi.number().required().messages(messages('terminal')),
    usuario: Joi.string().required().messages(messages('usuario')),
    atributos: Joi.array().items(atributoSchema).messages(messages('atributos')),
    id_asociado: Joi.string().messages(messages('id_asociado')),
    scheduler: Joi.boolean().optional().messages(messages('scheduler')),
    id_transaccion: Joi.number().integer().optional().messages(messages('id_transaccion')),
});

export const movilModificarSchema = Joi.object<EquipoMovilAliado>({
    codigo_equipo: Joi.string().required().messages(messages('codigo_equipo')),
    terminal: Joi.number().required().messages(messages('terminal')),
    usuario: Joi.string().required().messages(messages('usuario')),
    atributos: Joi.array().items(atributoSchema).optional().messages(messages('atributos')),
    id_segmento: Joi.string().optional().messages(messages('id_segmento')),
    id_segmento_antes: Joi.string().optional().messages(messages('id_segmento_antes')),
    retry: Joi.boolean().optional().messages(messages('retry')),
    scheduler: Joi.boolean().optional().messages(messages('scheduler')),
    id_transaccion: Joi.number().integer().optional().messages(messages('id_transaccion')),
});
