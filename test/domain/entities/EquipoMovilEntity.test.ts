import { EquipoMovilEntity } from '@domain/entities/EquipoMovilEntity';
import { IEquipoMovil } from '@application/data/in';

describe('EquipoMovilEntity', () => {
    const mockEquipoMovil: IEquipoMovil = {
        codigo_equipo: 'EQ001',
        terminal: 1,
        id_categoria: 10,
        nombre: 'Equipo móvil prueba',
        activo: true,
        usuario: 'nbetancur',
        origen: 'web',
        id_atributos: ['11', '22', '33', '44', '55'],
        especializacion: 99,
    };

    describe('constructor', () => {
        it('debe construir la entidad correctamente con especializacion', () => {
            const entity = new EquipoMovilEntity(mockEquipoMovil);

            expect(entity.codigo_equipo).toBe('EQ001');
            expect(entity.terminal).toBe(1);
            expect(entity.id_categoria).toBe(10);
            expect(entity.nombre).toBe('Equipo móvil prueba');
            expect(entity.activo).toBe(true);
            expect(entity.tiene_atributos_adicionales).toBe(false);
            expect(entity.tiene_horario_detallado).toBe(false);
            expect(entity.usuario).toBe('nbetancur');
            expect(entity.origen).toBe('web');
            expect(entity.id_transaccion).toBe(1);
            expect(entity.especializacion).toBe(99);

            expect(entity.atributos_operativos).toEqual([
                {
                    id_atributo: '11',
                    nombre_atributo: 'interno',
                    tipo_atributo: 'vinculo',
                },
                {
                    id_atributo: '22',
                    nombre_atributo: 'movil',
                    tipo_atributo: 'modalidad',
                },
                {
                    id_atributo: '33',
                    nombre_atributo: 'agrupada',
                    tipo_atributo: 'estrubtura',
                },
                {
                    id_atributo: '44',
                    nombre_atributo: 'nomina',
                    tipo_atributo: 'liquidacion',
                },
                {
                    id_atributo: '55',
                    nombre_atributo: 'No aplica',
                    tipo_atributo: 'transversal',
                },
            ]);
        });

        it('debe construir la entidad correctamente sin especializacion', () => {
            const dataSinEspecializacion: IEquipoMovil = {
                ...mockEquipoMovil,
                especializacion: undefined,
            };

            const entity = new EquipoMovilEntity(dataSinEspecializacion);

            expect(entity.especializacion).toBeUndefined();
        });
    });

    describe('atributosOperativos', () => {
        it('debe retornar los atributos operativos mapeados correctamente', () => {
            const entity = new EquipoMovilEntity(mockEquipoMovil);

            const result = entity.atributosOperativos(['1', '2', '3', '4', '5']);

            expect(result).toEqual([
                {
                    id_atributo: '1',
                    nombre_atributo: 'interno',
                    tipo_atributo: 'vinculo',
                },
                {
                    id_atributo: '2',
                    nombre_atributo: 'movil',
                    tipo_atributo: 'modalidad',
                },
                {
                    id_atributo: '3',
                    nombre_atributo: 'agrupada',
                    tipo_atributo: 'estrubtura',
                },
                {
                    id_atributo: '4',
                    nombre_atributo: 'nomina',
                    tipo_atributo: 'liquidacion',
                },
                {
                    id_atributo: '5',
                    nombre_atributo: 'No aplica',
                    tipo_atributo: 'transversal',
                },
            ]);
        });
    });

    describe('create', () => {
        it('debe retornar una instancia de EquipoMovilEntity', () => {
            const entity = EquipoMovilEntity.create(mockEquipoMovil);

            expect(entity).toBeInstanceOf(EquipoMovilEntity);
            expect(entity).toEqual(new EquipoMovilEntity(mockEquipoMovil));
        });
    });
});
