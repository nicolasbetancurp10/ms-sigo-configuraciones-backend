import Joi from 'joi';
import { messages } from './util';
import { ISegmentos } from '@application/data/in';

export const SegmentosSchema = Joi.object<ISegmentos>({
    id_aliado: Joi.number().integer().required().messages(messages('id_aliado')),
})
    .unknown(false)
    .messages({
        'object.unknown': 'Campo no permitido: "{#key}"',
    });
