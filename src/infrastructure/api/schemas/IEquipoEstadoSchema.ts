import Joi from 'joi';
import { messages } from './util';
import { IEquiposEstado } from '@application/data/in';

export const EquipoEstadoSchema = Joi.object<IEquiposEstado>({
    asociado: Joi.string().required().messages(messages('asociado')),
    terminal: Joi.number().integer().required().messages(messages('terminal')),
    rondero: Joi.boolean().required().messages(messages('rondero')),
    codigo_asociacion: Joi.number().integer().required().messages(messages('codigo_asociacion')),
    activo: Joi.boolean().required().messages(messages('activo')),
    usuario: Joi.string().required().messages(messages('usuario')),
});
