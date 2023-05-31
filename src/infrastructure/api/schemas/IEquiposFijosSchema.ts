import Joi from 'joi';
import { messages } from './util';
import { iEquiposFijos } from '@application/data/in';

const horarioDetalladoSchema = Joi.array().items(
    Joi.object({
        dia: Joi.string().required().messages(messages('horario_detallado.dia')),
        hora_inicio: Joi.string().required().allow(null).messages(messages('horario_detallado.hora_inicio')),
        hora_fin: Joi.string().required().allow(null).messages(messages('horario_detallado.hora_fin')),
        veinticuatro_horas: Joi.boolean().required().messages(messages('horario_detallado.veinticuatro_horas')),
        abierto: Joi.boolean().required().messages(messages('horario_detallado.abierto')),
    }),
);

export const iEquiposFijosSchema = Joi.object<iEquiposFijos>({
    categoria: Joi.number().required().messages(messages('categoria')),
    terminal: Joi.number().required().messages(messages('terminal')),
    nombre: Joi.string().required().messages(messages('nombre')),
    codigo_droop: Joi.string().required().messages(messages('codigo_droop')),
    usuario_equipo: Joi.string().required().messages(messages('usuario_equipo')),
    fijo_principal: Joi.string().required().messages(messages('fijo_principal')),
    correo: Joi.string().email().required().messages(messages('correo')),
    codigo_dane: Joi.string().required().messages(messages('codigo_dane')),
    departamento: Joi.string().required().messages(messages('departamento')),
    ciudad: Joi.string().required().messages(messages('ciudad')),
    direccion: Joi.string().required().messages(messages('direccion')),
    activo: Joi.boolean().required().messages(messages('activo')),
    telefono: Joi.string().required().messages(messages('telefono')),
    largo: Joi.string().required().messages(messages('largo')),
    ancho: Joi.string().required().messages(messages('ancho')),
    alto: Joi.string().required().messages(messages('alto')),
    horario_detallado: horarioDetalladoSchema.required().messages(messages('horario_detallado')),
    visualizacion_widget: Joi.boolean().required().messages(messages('visualizacion_widget')),
    dane_departamento: Joi.string().required().messages(messages('dane_departamento')),
    origen: Joi.string().required().messages(messages('origen')),
});
