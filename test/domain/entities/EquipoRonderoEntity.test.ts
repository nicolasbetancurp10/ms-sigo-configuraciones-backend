import { EquipoRonderoEntity } from '@domain/entities/EquipoRonderoEntity';
import { IEquiposRonderos } from '@application/data/in';

describe('EquipoRonderoEntity', () => {
    const mockEquipoRondero: IEquiposRonderos = {
        codigo_equipo: 'RON001',
        terminal: 12,
        nombre: 'Rondero prueba',
        activo: true,
        usuario: 'nbetancur',
        especializacion: 7,
        asociado: 'ASO001',
    };

    describe('constructor', () => {
        it('debe construir la entidad correctamente con especializacion', () => {
            const entity = new EquipoRonderoEntity(mockEquipoRondero);

            expect(entity.codigo_equipo).toBe('RON001');
            expect(entity.terminal).toBe(12);
            expect(entity.id_categoria).toBe(1);
            expect(entity.nombre).toBe('Rondero prueba');
            expect(entity.activo).toBe(true);
            expect(entity.tiene_atributos_adicionales).toBe(false);
            expect(entity.tiene_horario_detallado).toBe(false);
            expect(entity.usuario).toBe('nbetancur');
            expect(entity.origen).toBe('maestros-equipos-backend');
            expect(entity.id_transaccion).toBe(1);
            expect(entity.tiene_asociacion).toBe(true);
            expect(entity.especializacion).toBe(7);

            expect(entity.atributos_operativos).toEqual([
                {
                    id_atributo: '1-1',
                    nombre_atributo: 'interno',
                    tipo_atributo: 'vinculo',
                },
                {
                    id_atributo: '2-2',
                    nombre_atributo: 'movil',
                    tipo_atributo: 'modalidad',
                },
                {
                    id_atributo: '3-1',
                    nombre_atributo: 'agrupada',
                    tipo_atributo: 'estructura',
                },
                {
                    id_atributo: '4-1',
                    nombre_atributo: 'nomina',
                    tipo_atributo: 'liquidacion',
                },
                {
                    id_atributo: '5-0',
                    nombre_atributo: 'No aplica',
                    tipo_atributo: 'transversal',
                },
            ]);
        });

        it('debe construir la entidad correctamente sin especializacion', () => {
            const dataSinEspecializacion: IEquiposRonderos = {
                ...mockEquipoRondero,
                especializacion: undefined,
            };

            const entity = new EquipoRonderoEntity(dataSinEspecializacion);

            expect(entity.especializacion).toBeUndefined();
        });
    });

    describe('atributosOperativos', () => {
        it('debe retornar los atributos operativos por defecto', () => {
            const entity = new EquipoRonderoEntity(mockEquipoRondero);

            const result = entity.atributosOperativos();

            expect(result).toEqual([
                {
                    id_atributo: '1-1',
                    nombre_atributo: 'interno',
                    tipo_atributo: 'vinculo',
                },
                {
                    id_atributo: '2-2',
                    nombre_atributo: 'movil',
                    tipo_atributo: 'modalidad',
                },
                {
                    id_atributo: '3-1',
                    nombre_atributo: 'agrupada',
                    tipo_atributo: 'estructura',
                },
                {
                    id_atributo: '4-1',
                    nombre_atributo: 'nomina',
                    tipo_atributo: 'liquidacion',
                },
                {
                    id_atributo: '5-0',
                    nombre_atributo: 'No aplica',
                    tipo_atributo: 'transversal',
                },
            ]);
        });
    });

    describe('create', () => {
        it('debe retornar una instancia de EquipoRonderoEntity', () => {
            const entity = EquipoRonderoEntity.create(mockEquipoRondero);

            expect(entity).toBeInstanceOf(EquipoRonderoEntity);
            expect(entity).toEqual(new EquipoRonderoEntity(mockEquipoRondero));
        });
    });
});
