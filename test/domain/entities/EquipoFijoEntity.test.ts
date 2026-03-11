import { EquipoFijoEntity } from '@domain/entities/EquipoFijoEntity';
import { iEquiposFijos, HorarioDetallado } from '@application/data/in';

describe('EquipoFijoEntity', () => {
    const horarioDetallado: HorarioDetallado = {
        Lunes: { veinticuatro_horas: false, abierto: true, horarios: [{ horaInicio: '08:00', horaFin: '18:00' }] },
        Martes: { veinticuatro_horas: false, abierto: true, horarios: [{ horaInicio: '08:00', horaFin: '18:00' }] },
        Miercoles: { veinticuatro_horas: false, abierto: true, horarios: [{ horaInicio: '08:00', horaFin: '18:00' }] },
        Jueves: { veinticuatro_horas: false, abierto: true, horarios: [{ horaInicio: '08:00', horaFin: '18:00' }] },
        Viernes: { veinticuatro_horas: false, abierto: true, horarios: [{ horaInicio: '08:00', horaFin: '18:00' }] },
        Sabado: { veinticuatro_horas: false, abierto: true, horarios: [{ horaInicio: '08:00', horaFin: '18:00' }] },
        Domingo: { veinticuatro_horas: false, abierto: true, horarios: [{ horaInicio: '08:00', horaFin: '18:00' }] },
    };

    const dataBase: iEquiposFijos = {
        categoria: 2,
        terminal: 123,
        nombre: 'Equipo fijo',
        codigo_droop: 'EQ001',
        usuario_equipo: 'user1',
        fijo_principal: 'true',
        correo: 'test@test.com',
        codigo_dane: '05001',
        departamento: 'Antioquia',
        ciudad: 'Medellín',
        direccion: 'Calle 1',
        activo: true,
        telefono: '3001234567',
        largo: '30',
        ancho: '20',
        alto: '10',
        dane_departamento: '05',
        visualizacion_widget: true,
        horario_detallado: horarioDetallado,
        origen: 'manual',
    };

    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('debe crear la entidad correctamente cuando no es aliado', () => {
        const result = new EquipoFijoEntity(dataBase, 6.25, -75.56, 'Centro');

        expect(result.codigo_equipo).toBe('EQ001');
        expect(result.terminal).toBe(123);
        expect(result.id_categoria).toBe(2);
        expect(result.nombre).toBe('Equipo fijo');
        expect(result.activo).toBe(true);
        expect(result.tiene_atributos_adicionales).toBe(true);
        expect(result.tiene_horario_detallado).toBe(true);
        expect(result.horario_detallado).toEqual(horarioDetallado);
        expect(result.usuario).toBe('user1');
        expect(result.origen).toBe('manual');
        expect(result.id_transaccion).toBe(1);
        expect(result.especializacion).toBeUndefined();
        expect(result.atributos_adicionales).toEqual([
            { id_atributo: 2, nombre_campo: 'direccion', valor: 'Calle 1', tipo_validacion: 'direccion' },
            { id_atributo: 3, nombre_campo: 'correo', valor: 'test@test.com', tipo_validacion: 'email' },
            { id_atributo: 4, nombre_campo: 'telefono', valor: '3001234567', tipo_validacion: 'telefono' },
            { id_atributo: 7, nombre_campo: 'codigo_dane', valor: '05001', tipo_validacion: 'alfanumerico' },
            { id_atributo: 8, nombre_campo: 'alto', valor: '10', tipo_validacion: 'numerico' },
            { id_atributo: 9, nombre_campo: 'ancho', valor: '20', tipo_validacion: 'numerico' },
            { id_atributo: 10, nombre_campo: 'largo', valor: '30', tipo_validacion: 'numerico' },
            { id_atributo: 11, nombre_campo: 'latitud', valor: '6.25', tipo_validacion: 'numerico' },
            { id_atributo: 12, nombre_campo: 'longitud', valor: '-75.56', tipo_validacion: 'numerico' },
            { id_atributo: 13, nombre_campo: 'ciudad', valor: 'Medellín', tipo_validacion: 'alfanumericotildes' },
            { id_atributo: 14, nombre_campo: 'visibilidad_widget', valor: 'true', tipo_validacion: 'buleano' },
            { id_atributo: 16, nombre_campo: 'fijo_principal', valor: 'true', tipo_validacion: 'buleano' },
            { id_atributo: 17, nombre_campo: 'subzona', valor: 'Centro', tipo_validacion: 'alfanumerico' },
            {
                id_atributo: 19,
                nombre_campo: 'departamento',
                valor: 'Antioquia',
                tipo_validacion: 'alfanumericotildes',
            },
            { id_atributo: 21, nombre_campo: 'dane_departamento', valor: '05', tipo_validacion: 'numerico' },
        ]);
        expect(result.atributos_operativos).toEqual([
            { id_atributo: '1-1', nombre_atributo: 'interno', tipo_atributo: 'vinculo' },
            { id_atributo: '2-1', nombre_atributo: 'fijo', tipo_atributo: 'modalidad' },
            { id_atributo: '3-1', nombre_atributo: 'agrupada', tipo_atributo: 'estructura' },
            { id_atributo: '4-1', nombre_atributo: 'nomina', tipo_atributo: 'liquidacion' },
            { id_atributo: '5-0', nombre_atributo: 'No aplica', tipo_atributo: 'transversal' },
        ]);
    });

    it('debe crear la entidad correctamente cuando es aliado', () => {
        const data: iEquiposFijos = {
            ...dataBase,
            aliado: true,
            categoria: 99,
            especializacion: 7,
        };

        const result = new EquipoFijoEntity(data, 1, 2, 'Norte');

        expect(result.id_categoria).toBe(1);
        expect(result.especializacion).toBe(7);
        expect(result.atributos_operativos).toEqual([
            { id_atributo: '1-2', nombre_atributo: 'externo', tipo_atributo: 'vinculo' },
            { id_atributo: '2-1', nombre_atributo: 'fijo', tipo_atributo: 'modalidad' },
            { id_atributo: '3-1', nombre_atributo: 'agrupada', tipo_atributo: 'estructura' },
            { id_atributo: '4-2', nombre_atributo: 'acuerdo', tipo_atributo: 'liquidacion' },
            { id_atributo: '5-0', nombre_atributo: 'No aplica', tipo_atributo: 'transversal' },
        ]);
    });

    it('debe retornar atributos operativos para aliado false', () => {
        const entity = new EquipoFijoEntity(dataBase, 6, 7, 'Centro');

        const result = entity.atributosOperativos(false);

        expect(result).toEqual([
            { id_atributo: '1-1', nombre_atributo: 'interno', tipo_atributo: 'vinculo' },
            { id_atributo: '2-1', nombre_atributo: 'fijo', tipo_atributo: 'modalidad' },
            { id_atributo: '3-1', nombre_atributo: 'agrupada', tipo_atributo: 'estructura' },
            { id_atributo: '4-1', nombre_atributo: 'nomina', tipo_atributo: 'liquidacion' },
            { id_atributo: '5-0', nombre_atributo: 'No aplica', tipo_atributo: 'transversal' },
        ]);
    });

    it('debe retornar atributos operativos para aliado true', () => {
        const entity = new EquipoFijoEntity(dataBase, 6, 7, 'Centro');

        const result = entity.atributosOperativos(true);

        expect(result).toEqual([
            { id_atributo: '1-2', nombre_atributo: 'externo', tipo_atributo: 'vinculo' },
            { id_atributo: '2-1', nombre_atributo: 'fijo', tipo_atributo: 'modalidad' },
            { id_atributo: '3-1', nombre_atributo: 'agrupada', tipo_atributo: 'estructura' },
            { id_atributo: '4-2', nombre_atributo: 'acuerdo', tipo_atributo: 'liquidacion' },
            { id_atributo: '5-0', nombre_atributo: 'No aplica', tipo_atributo: 'transversal' },
        ]);
    });

    it('debe retornar atributos adicionales correctamente', () => {
        const entity = new EquipoFijoEntity(dataBase, 6, 7, 'Centro');

        const result = entity.atributosAdicionales(dataBase, 10.5, -20.3, 'Sur');

        expect(result).toEqual([
            { id_atributo: 2, nombre_campo: 'direccion', valor: 'Calle 1', tipo_validacion: 'direccion' },
            { id_atributo: 3, nombre_campo: 'correo', valor: 'test@test.com', tipo_validacion: 'email' },
            { id_atributo: 4, nombre_campo: 'telefono', valor: '3001234567', tipo_validacion: 'telefono' },
            { id_atributo: 7, nombre_campo: 'codigo_dane', valor: '05001', tipo_validacion: 'alfanumerico' },
            { id_atributo: 8, nombre_campo: 'alto', valor: '10', tipo_validacion: 'numerico' },
            { id_atributo: 9, nombre_campo: 'ancho', valor: '20', tipo_validacion: 'numerico' },
            { id_atributo: 10, nombre_campo: 'largo', valor: '30', tipo_validacion: 'numerico' },
            { id_atributo: 11, nombre_campo: 'latitud', valor: '10.5', tipo_validacion: 'numerico' },
            { id_atributo: 12, nombre_campo: 'longitud', valor: '-20.3', tipo_validacion: 'numerico' },
            { id_atributo: 13, nombre_campo: 'ciudad', valor: 'Medellín', tipo_validacion: 'alfanumericotildes' },
            { id_atributo: 14, nombre_campo: 'visibilidad_widget', valor: 'true', tipo_validacion: 'buleano' },
            { id_atributo: 16, nombre_campo: 'fijo_principal', valor: 'true', tipo_validacion: 'buleano' },
            { id_atributo: 17, nombre_campo: 'subzona', valor: 'Sur', tipo_validacion: 'alfanumerico' },
            {
                id_atributo: 19,
                nombre_campo: 'departamento',
                valor: 'Antioquia',
                tipo_validacion: 'alfanumericotildes',
            },
            { id_atributo: 21, nombre_campo: 'dane_departamento', valor: '05', tipo_validacion: 'numerico' },
        ]);
    });

    it('debe crear la entidad usando el método estático create', () => {
        const result = EquipoFijoEntity.create(dataBase, 6.25, -75.56, 'Centro');

        expect(result).toBeInstanceOf(EquipoFijoEntity);
        expect(result.codigo_equipo).toBe('EQ001');
        expect(result.terminal).toBe(123);
        expect(result.usuario).toBe('user1');
    });
});
