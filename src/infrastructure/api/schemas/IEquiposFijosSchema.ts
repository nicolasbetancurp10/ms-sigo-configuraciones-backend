import Joi from 'joi';
import { messages } from './util';
import { iEquiposFijos } from '@application/data/in';

const HorarioDetalladoSchemaHoras = {
    horaInicio: Joi.string().required().allow(null).messages(messages('horaInicio')),
    horaFin: Joi.string().required().allow(null).messages(messages('horaFin')),
};

const HorarioDetalladoSchemaDias = {
    veinticuatro_horas: Joi.boolean().required().messages(messages('veinticuatro_horas')),
    abierto: Joi.boolean().required().messages(messages('abierto')),
    horarios: Joi.array().items(HorarioDetalladoSchemaHoras).min(1).required().messages(messages('horarios')),
};

export const HorarioDetalladoSchema = {
    Lunes: Joi.object({ ...HorarioDetalladoSchemaDias })
        .required()
        .messages(messages('horario_detallado.Lunes')),
    Martes: Joi.object({ ...HorarioDetalladoSchemaDias })
        .required()
        .messages(messages('horario_detallado.Martes')),
    Miercoles: Joi.object({ ...HorarioDetalladoSchemaDias })
        .required()
        .messages(messages('horario_detallado.Miercoles')),
    Jueves: Joi.object({ ...HorarioDetalladoSchemaDias })
        .required()
        .messages(messages('horario_detallado.Jueves')),
    Viernes: Joi.object({ ...HorarioDetalladoSchemaDias })
        .required()
        .messages(messages('horario_detallado.Viernes')),
    Sabado: Joi.object({ ...HorarioDetalladoSchemaDias })
        .required()
        .messages(messages('horario_detallado.Sabado')),
    Domingo: Joi.object({ ...HorarioDetalladoSchemaDias })
        .required()
        .messages(messages('horario_detallado.Domingo')),
};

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
    horario_detallado: Joi.object({ ...HorarioDetalladoSchema })
        .required()
        .messages(messages('horario_detallado')),
    visualizacion_widget: Joi.boolean().required().messages(messages('visualizacion_widget')),
    dane_departamento: Joi.string().required().messages(messages('dane_departamento')),
    origen: Joi.string().required().messages(messages('origen')),
    aliado: Joi.boolean().optional().messages(messages('aliado')),
    id_segmento: Joi.string().optional().messages(messages('id_segmento')),
    retry: Joi.boolean().optional().messages(messages('retry')),
    especializacion: Joi.number().optional().messages(messages('especializacion')),
    scheduler: Joi.boolean().optional().messages(messages('scheduler')),
    id_transaccion: Joi.number().integer().optional().messages(messages('id_transaccion')),
});
