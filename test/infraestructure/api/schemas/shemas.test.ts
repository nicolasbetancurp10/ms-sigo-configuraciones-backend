import 'reflect-metadata';
import {
    editEquiposFijosSchema,
    EquipoEstadoSchema,
    equipoExistenteSchema,
    equipoMovilSchema,
    equipoRonderoSchema,
    equipoSugeridoSchema,
    HorarioDetalladoSchema,
    iEquiposFijosSchema,
} from '@infrastructure/api';
import {
    atributoSchema,
    movilModificarSchema,
    ronderoModificarSchema,
} from '@infrastructure/api/schemas/IEquipoRonderoSchema';
import Joi from 'joi';

const horarioDiaValido = {
    veinticuatro_horas: false,
    abierto: true,
    horarios: [
        {
            horaInicio: '08:00',
            horaFin: '18:00',
        },
    ],
};

const horarioDetalladoValido = {
    Lunes: { ...horarioDiaValido },
    Martes: { ...horarioDiaValido },
    Miercoles: { ...horarioDiaValido },
    Jueves: { ...horarioDiaValido },
    Viernes: { ...horarioDiaValido },
    Sabado: { ...horarioDiaValido },
    Domingo: { ...horarioDiaValido },
};

describe('Schemas Joi', () => {
    describe('atributoSchema', () => {
        it('debe validar un atributo válido', () => {
            const payload = {
                id_atributo: 1,
                nombre_campo: 'color',
                valor: 'rojo',
                tipo_validacion: 'texto',
            };

            const { error, value } = atributoSchema.validate(payload);

            expect(error).toBeUndefined();
            expect(value).toEqual(payload);
        });

        it('debe fallar si falta id_atributo', () => {
            const payload = {
                nombre_campo: 'color',
                valor: 'rojo',
                tipo_validacion: 'texto',
            };

            const { error } = atributoSchema.validate(payload);

            expect(error).toBeDefined();
        });
    });

    describe('ronderoModificarSchema', () => {
        it('debe validar payload válido', () => {
            const payload = {
                codigo_equipo: 'RON001',
                terminal: 1,
                usuario: 'nbetancur',
                atributos: [
                    {
                        id_atributo: 1,
                        nombre_campo: 'campo',
                        valor: 'valor',
                        tipo_validacion: 'texto',
                    },
                ],
                id_asociado: 'ASO1',
                scheduler: true,
                id_transaccion: 10,
            };

            const { error, value } = ronderoModificarSchema.validate(payload);

            expect(error).toBeUndefined();
            expect(value).toEqual(payload);
        });

        it('debe fallar si falta codigo_equipo', () => {
            const payload = {
                terminal: 1,
                usuario: 'nbetancur',
            };

            const { error } = ronderoModificarSchema.validate(payload);

            expect(error).toBeDefined();
        });
    });

    describe('movilModificarSchema', () => {
        it('debe validar payload válido', () => {
            const payload = {
                codigo_equipo: 'MOV001',
                terminal: 1,
                usuario: 'nbetancur',
                atributos: [
                    {
                        id_atributo: 1,
                        nombre_campo: 'campo',
                        valor: 'valor',
                        tipo_validacion: 'texto',
                    },
                ],
                id_segmento: '1',
                id_segmento_antes: '2',
                retry: true,
                scheduler: false,
                id_transaccion: 100,
            };

            const { error, value } = movilModificarSchema.validate(payload);

            expect(error).toBeUndefined();
            expect(value).toEqual(payload);
        });

        it('debe fallar si falta usuario', () => {
            const payload = {
                codigo_equipo: 'MOV001',
                terminal: 1,
            };

            const { error } = movilModificarSchema.validate(payload);

            expect(error).toBeDefined();
        });
    });

    describe('editEquiposFijosSchema', () => {
        it('debe validar payload mínimo válido', () => {
            const payload = {
                terminal: 1,
                codigo_equipo: 'FIJO001',
                usuario_equipo: 'usuario1',
            };

            const { error, value } = editEquiposFijosSchema.validate(payload);

            expect(error).toBeUndefined();
            expect(value).toEqual(payload);
        });

        it('debe validar horario_detallado opcional cuando viene informado', () => {
            const payload = {
                terminal: 1,
                codigo_equipo: 'FIJO001',
                usuario_equipo: 'usuario1',
                horario_detallado: horarioDetalladoValido,
            };

            const { error } = editEquiposFijosSchema.validate(payload);

            expect(error).toBeUndefined();
        });

        it('debe fallar si falta terminal', () => {
            const payload = {
                codigo_equipo: 'FIJO001',
                usuario_equipo: 'usuario1',
            };

            const { error } = editEquiposFijosSchema.validate(payload);

            expect(error).toBeDefined();
        });
    });

    describe('EquipoEstadoSchema', () => {
        it('debe validar payload válido', () => {
            const payload = {
                asociado: 'ASO1',
                terminal: 1,
                rondero: true,
                codigo_asociacion: 100,
                activo: true,
                usuario: 'nbetancur',
            };

            const { error, value } = EquipoEstadoSchema.validate(payload);

            expect(error).toBeUndefined();
            expect(value).toEqual(payload);
        });

        it('debe fallar si falta activo', () => {
            const payload = {
                asociado: 'ASO1',
                terminal: 1,
                rondero: true,
                codigo_asociacion: 100,
                usuario: 'nbetancur',
            };

            const { error } = EquipoEstadoSchema.validate(payload);

            expect(error).toBeDefined();
        });
    });

    describe('HorarioDetalladoSchema', () => {
        it('debe permitir construir un objeto Joi válido para horario detallado', () => {
            const schema = Joi.object({ ...HorarioDetalladoSchema });

            const { error, value } = schema.validate(horarioDetalladoValido);

            expect(error).toBeUndefined();
            expect(value).toEqual(horarioDetalladoValido);
        });

        it('debe fallar si falta Domingo porque es obligatorio', () => {
            const schema = Joi.object({ ...HorarioDetalladoSchema });

            const { Domingo, ...payload } = horarioDetalladoValido;

            const { error } = schema.validate(payload);

            expect(error).toBeDefined();
        });
    });

    describe('iEquiposFijosSchema', () => {
        it('debe validar payload completo válido', () => {
            const payload = {
                categoria: 1,
                terminal: 1,
                nombre: 'Equipo fijo',
                codigo_droop: 'DROP001',
                usuario_equipo: 'user1',
                fijo_principal: 'SI',
                correo: 'correo@test.com',
                codigo_dane: '05001',
                departamento: 'Antioquia',
                ciudad: 'Medellin',
                direccion: 'Calle 1',
                activo: true,
                telefono: '3001234567',
                largo: '10',
                ancho: '20',
                alto: '30',
                horario_detallado: horarioDetalladoValido,
                visualizacion_widget: true,
                dane_departamento: '05',
                origen: 'MIO',
                aliado: true,
                id_segmento: '1',
                retry: false,
                especializacion: 2,
                scheduler: true,
                id_transaccion: 77,
            };

            const { error, value } = iEquiposFijosSchema.validate(payload);

            expect(error).toBeUndefined();
            expect(value).toEqual(payload);
        });

        it('debe fallar si falta nombre', () => {
            const payload = {
                categoria: 1,
                terminal: 1,
                codigo_droop: 'DROP001',
                usuario_equipo: 'user1',
                fijo_principal: 'SI',
                correo: 'correo@test.com',
                codigo_dane: '05001',
                departamento: 'Antioquia',
                ciudad: 'Medellin',
                direccion: 'Calle 1',
                activo: true,
                telefono: '3001234567',
                largo: '10',
                ancho: '20',
                alto: '30',
                horario_detallado: horarioDetalladoValido,
                visualizacion_widget: true,
                dane_departamento: '05',
                origen: 'MIO',
            };

            const { error } = iEquiposFijosSchema.validate(payload);

            expect(error).toBeDefined();
        });
    });

    describe('equipoRonderoSchema', () => {
        it('debe validar payload válido', () => {
            const payload = {
                nombre: 'Rondero 1',
                codigo_equipo: 'RON001',
                usuario: 'nbetancur',
                terminal: 1,
                asociado: 'ASO1',
                activo: true,
                especializacion: 2,
                scheduler: true,
                id_transaccion: 1,
            };

            const { error, value } = equipoRonderoSchema.validate(payload);

            expect(error).toBeUndefined();
            expect(value).toEqual(payload);
        });

        it('debe fallar si falta asociado', () => {
            const payload = {
                nombre: 'Rondero 1',
                codigo_equipo: 'RON001',
                usuario: 'nbetancur',
                terminal: 1,
                activo: true,
            };

            const { error } = equipoRonderoSchema.validate(payload);

            expect(error).toBeDefined();
        });
    });

    describe('equipoMovilSchema', () => {
        it('debe validar payload válido', () => {
            const payload = {
                nombre: 'Movil 1',
                codigo_equipo: 'MOV001',
                usuario: 'nbetancur',
                id_categoria: 5,
                terminal: 1,
                id_atributos: ['1', '2'],
                activo: true,
                origen: 'MIO',
                aliado: false,
                retry: true,
                id_segmento: '10',
                especializacion: 1,
                scheduler: false,
                id_transaccion: 50,
            };

            const { error, value } = equipoMovilSchema.validate(payload);

            expect(error).toBeUndefined();
            expect(value).toEqual(payload);
        });

        it('debe fallar si falta id_atributos', () => {
            const payload = {
                nombre: 'Movil 1',
                codigo_equipo: 'MOV001',
                usuario: 'nbetancur',
                id_categoria: 5,
                terminal: 1,
                activo: true,
                origen: 'MIO',
            };

            const { error } = equipoMovilSchema.validate(payload);

            expect(error).toBeDefined();
        });
    });

    describe('equipoSugeridoSchema', () => {
        it('debe validar payload válido', () => {
            const payload = {
                inicio: 1,
                fin: 10,
                terminal: 20,
            };

            const { error, value } = equipoSugeridoSchema.validate(payload);

            expect(error).toBeUndefined();
            expect(value).toEqual(payload);
        });

        it('debe fallar si envían propiedades no permitidas', () => {
            const payload = {
                inicio: 1,
                fin: 10,
                terminal: 20,
                extra: 'no-permitido',
            };

            const { error } = equipoSugeridoSchema.validate(payload);

            expect(error).toBeDefined();
        });
    });

    describe('equipoExistenteSchema', () => {
        it('debe validar payload válido', () => {
            const payload = {
                equipo: 'EQ001',
                terminal: 20,
            };

            const { error, value } = equipoExistenteSchema.validate(payload);

            expect(error).toBeUndefined();
            expect(value).toEqual(payload);
        });

        it('debe fallar si envían propiedades no permitidas', () => {
            const payload = {
                equipo: 'EQ001',
                terminal: 20,
                extra: 'no-permitido',
            };

            const { error } = equipoExistenteSchema.validate(payload);

            expect(error).toBeDefined();
        });
    });
});
