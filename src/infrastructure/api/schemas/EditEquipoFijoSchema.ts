import Joi from 'joi';
import { messages } from './util';
import { IEditEquipos } from '@application/data/in';

const HorarioDetalladoSchemaHoras = {
    horaInicio: Joi.string().required().allow(null).messages(messages('horaInicio')),
    horaFin: Joi.string().required().allow(null).messages(messages('horaFin')),
};

const HorarioDetalladoSchemaDias = {
    veinticuatro_horas: Joi.boolean().required().messages(messages('veinticuatro_horas')),
    abierto: Joi.boolean().required().messages(messages('abierto')),
    horarios: Joi.array().items(HorarioDetalladoSchemaHoras).min(1).required().messages(messages('horarios')),
};

const HorarioDetalladoSchema = {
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

export const editEquiposFijosSchema = Joi.object<IEditEquipos>({
    terminal: Joi.number().required().messages(messages('terminal')),
    codigo_equipo: Joi.string().required().messages(messages('codigo_equipo')),
    categoria: Joi.number().optional().messages(messages('categoria')),
    usuario_equipo: Joi.string().required().messages(messages('usuario_equipo')),
    horario_detallado: Joi.object({ ...HorarioDetalladoSchema })
        .optional()
        .messages(messages('horario_detallado')),
    visualizacion_widget: Joi.boolean().optional().messages(messages('visibilidad_widget')),
    direccion: Joi.string().optional().messages(messages('direccion')),
    correo: Joi.string().email().optional().messages(messages('correo')),
    telefono: Joi.number().optional().messages(messages('telefono')),
    alto: Joi.number().optional().messages(messages('alto')),
    ancho: Joi.number().optional().messages(messages('ancho')),
    largo: Joi.number().optional().messages(messages('largo')),
    latitud: Joi.number().optional().messages(messages('latitud')),
    longitud: Joi.number().optional().messages(messages('longitud')),
    ciudad: Joi.string().optional().messages(messages('ciudad')),
    codigo_dane: Joi.string().optional().messages(messages('codigo_dane')),
    fijo_principal: Joi.boolean().optional().messages(messages('fijo_principal')),
    departamento: Joi.string().optional().messages(messages('departamento')),
    dane_departamento: Joi.string().optional().messages(messages('dane_departamento')),
    subzona: Joi.string().optional().messages(messages('subzona')),
    nombre: Joi.string().optional().messages(messages('nombre')),
    segmento_actual: Joi.number().optional().messages(messages('segmento_actual')),
    nuevo_segmento: Joi.number().optional().messages(messages('nuevo_segmento')),
    retry: Joi.boolean().optional().messages(messages('retry')),
    especializacion: Joi.number().optional().allow(null).messages(messages('especializacion')),
    scheduler: Joi.boolean().optional().messages(messages('scheduler')),
    id_transaccion: Joi.number().integer().optional().messages(messages('id_transaccion')),
});
