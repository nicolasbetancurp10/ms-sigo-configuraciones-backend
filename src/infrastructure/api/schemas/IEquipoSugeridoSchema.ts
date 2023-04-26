import { IEquipoSugerido } from '@application/data/in';
import Joi from 'joi';
import { messages } from './util';

export const equipoSugeridoSchema = Joi.object<IEquipoSugerido>({
    fin: Joi.any().required().messages(messages('fin')),
    inicio: Joi.any().required().messages(messages('inicio')),
    terminal: Joi.any().required().messages(messages('terminal')),
}).unknown(true);
