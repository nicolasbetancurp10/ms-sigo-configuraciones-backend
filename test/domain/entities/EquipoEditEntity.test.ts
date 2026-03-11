import { EquipoEditEntity } from '@domain/entities/EquipoEditEntity';
import { IEditEquipos, HorarioDetallado } from '@application/data/in';

describe('EquipoEditEntity', () => {
    const horarioDetallado: HorarioDetallado = {
        Lunes: { veinticuatro_horas: false, abierto: true, horarios: [{ horaInicio: '08:00', horaFin: '18:00' }] },
        Martes: { veinticuatro_horas: false, abierto: true, horarios: [{ horaInicio: '08:00', horaFin: '18:00' }] },
        Miercoles: { veinticuatro_horas: false, abierto: true, horarios: [{ horaInicio: '08:00', horaFin: '18:00' }] },
        Jueves: { veinticuatro_horas: false, abierto: true, horarios: [{ horaInicio: '08:00', horaFin: '18:00' }] },
        Viernes: { veinticuatro_horas: false, abierto: true, horarios: [{ horaInicio: '08:00', horaFin: '18:00' }] },
        Sabado: { veinticuatro_horas: false, abierto: true, horarios: [{ horaInicio: '08:00', horaFin: '18:00' }] },
        Domingo: { veinticuatro_horas: false, abierto: true, horarios: [{ horaInicio: '08:00', horaFin: '18:00' }] },
    };

    it('debe crear la entidad con horario y atributos adicionales', () => {
        const data: IEditEquipos = {
            terminal: 123,
            codigo_equipo: 'EQ001',
            usuario_equipo: 'user1',
            horario_detallado: horarioDetallado,
            latitud: 6.25,
            longitud: -75.56,
            alto: 10,
            ancho: 20,
            largo: 30,
            ciudad: 'Medellín',
            codigo_dane: '05001',
            codigo_droop: 'DR001',
            correo: 'test@test.com',
            dane_departamento: '05',
            departamento: 'Antioquia',
            direccion: 'Calle 1',
            fijo_principal: true,
            subzona: 'Centro',
            nombre: 'Equipo fijo',
            especializacion: 7,
            telefono: 300123456,
            visualizacion_widget: false,
        };

        const result = new EquipoEditEntity(data);

        expect(result.terminal).toBe(123);
        expect(result.codigo_equipo).toBe('EQ001');
        expect(result.usuario).toBe('user1');
        expect(result.horario_detallado).toEqual(horarioDetallado);
        expect(result.atributos).toEqual([
            { id_atributo: 8, nombre_campo: 'alto', valor: '10', tipo_validacion: 'numerico' },
            { id_atributo: 9, nombre_campo: 'ancho', valor: '20', tipo_validacion: 'numerico' },
            { id_atributo: 10, nombre_campo: 'largo', valor: '30', tipo_validacion: 'numerico' },
            { id_atributo: 13, nombre_campo: 'ciudad', valor: 'Medellín', tipo_validacion: 'alfanumericotildes' },
            { id_atributo: 7, nombre_campo: 'codigo_dane', valor: '05001', tipo_validacion: 'alfanumerico' },
            { id_atributo: 20, nombre_campo: 'codigo_droop', valor: 'DR001', tipo_validacion: 'alfanumerico' },
            { id_atributo: 3, nombre_campo: 'correo', valor: 'test@test.com', tipo_validacion: 'email' },
            { id_atributo: 21, nombre_campo: 'dane_departamento', valor: '05', tipo_validacion: 'numerico' },
            {
                id_atributo: 19,
                nombre_campo: 'departamento',
                valor: 'Antioquia',
                tipo_validacion: 'alfanumericotildes',
            },
            { id_atributo: 2, nombre_campo: 'direccion', valor: 'Calle 1', tipo_validacion: 'direccion' },
            { id_atributo: 16, nombre_campo: 'fijo_principal', valor: 'true', tipo_validacion: 'buleano' },
            { id_atributo: 11, nombre_campo: 'latitud', valor: '6.25', tipo_validacion: 'numerico' },
            { id_atributo: 12, nombre_campo: 'longitud', valor: '-75.56', tipo_validacion: 'numerico' },
            { id_atributo: 17, nombre_campo: 'subzona', valor: 'Centro', tipo_validacion: 'alfanumerico' },
            { id_atributo: 200, nombre_campo: 'nombre', valor: 'Equipo fijo', tipo_validacion: 'nombre' },
            { id_atributo: 500, nombre_campo: 'especializacion', valor: '7', tipo_validacion: 'numericonull' },
            { id_atributo: 4, nombre_campo: 'telefono', valor: '300123456', tipo_validacion: 'numerico' },
            { id_atributo: 14, nombre_campo: 'visibilidad_widget', valor: 'false', tipo_validacion: 'buleano' },
        ]);
    });

    it('debe asignar horario_detallado en null cuando no se envía', () => {
        const data: IEditEquipos = {
            terminal: 123,
            codigo_equipo: 'EQ001',
            usuario_equipo: 'user1',
            latitud: 6.25,
        };

        const result = new EquipoEditEntity(data);

        expect(result.horario_detallado).toBeNull();
        expect(result.atributos).toEqual([
            { id_atributo: 11, nombre_campo: 'latitud', valor: '6.25', tipo_validacion: 'numerico' },
        ]);
    });

    it('debe permitir especializacion null', () => {
        const data: IEditEquipos = {
            terminal: 123,
            codigo_equipo: 'EQ001',
            usuario_equipo: 'user1',
            especializacion: null,
            latitud: 1,
        };

        const result = new EquipoEditEntity(data);

        expect(result.atributos).toEqual([
            { id_atributo: 11, nombre_campo: 'latitud', valor: '1', tipo_validacion: 'numerico' },
            { id_atributo: 500, nombre_campo: 'especializacion', valor: 'null', tipo_validacion: 'numericonull' },
        ]);
    });

    it('debe permitir booleanos en false', () => {
        const data: IEditEquipos = {
            terminal: 123,
            codigo_equipo: 'EQ001',
            usuario_equipo: 'user1',
            fijo_principal: false,
            visualizacion_widget: true,
            latitud: 1,
        };

        const result = new EquipoEditEntity(data);

        expect(result.atributos).toEqual([
            { id_atributo: 16, nombre_campo: 'fijo_principal', valor: 'false', tipo_validacion: 'buleano' },
            { id_atributo: 11, nombre_campo: 'latitud', valor: '1', tipo_validacion: 'numerico' },
            { id_atributo: 14, nombre_campo: 'visibilidad_widget', valor: 'true', tipo_validacion: 'buleano' },
        ]);
    });

    it('debe lanzar error cuando no se envían atributos ni horario detallado', () => {
        const data: IEditEquipos = {
            terminal: 123,
            codigo_equipo: 'EQ001',
            usuario_equipo: 'user1',
            latitud: 0,
        };

        expect(() => new EquipoEditEntity(data)).toThrow('Debe enviar al menos un atributo para modificar');
    });
    it('debe crear la entidad usando el método estático create', () => {
        const data: IEditEquipos = {
            terminal: 123,
            codigo_equipo: 'EQ001',
            usuario_equipo: 'user1',
            latitud: 10,
        };

        const result = EquipoEditEntity.create(data);

        expect(result).toBeInstanceOf(EquipoEditEntity);
        expect(result.terminal).toBe(123);
        expect(result.codigo_equipo).toBe('EQ001');
        expect(result.usuario).toBe('user1');
        expect(result.atributos).toEqual([
            { id_atributo: 11, nombre_campo: 'latitud', valor: '10', tipo_validacion: 'numerico' },
        ]);
    });
});
