import { IEquipoSugerido } from '@application/data/in';
import Joi from 'joi';
import { messages } from './util';

export const equipoSugeridoSchema = Joi.object<IEquipoSugerido>({
    fin: Joi.number().integer().required().messages(messages('fin')),
    inicio: Joi.number().integer().required().messages(messages('inicio')),
    terminal: Joi.number().integer().required().messages(messages('terminal')),
}).unknown(true);
