import Joi from 'joi';
import { messages } from './util';
import { IAliados } from '@application/data/in';

export const AliadosSchema = Joi.object<IAliados>({
    terminal: Joi.number().integer().optional().messages(messages('terminal')),
})
    .unknown(false)
    .messages({
        'object.unknown': 'Campo no permitido: "{#key}"',
    });
