import { EquiposRonderosEntity } from '@domain/entities/EquiposRonderosEntity';
import { EquipoRondero } from '@application/data/in';

describe('EquiposRonderosEntity', () => {
    const mockEquipoRondero: EquipoRondero = {
        codigo_equipo: 'RON123',
        terminal: 5,
        usuario: 'nbetancur',
        atributos: [
            {
                id_atributo: 1,
                valor: 'activo',
                nombre_campo: 'estado',
                tipo_validacion: 'vinculo',
            },
            {
                id_atributo: 2,
                valor: 'movil',
                nombre_campo: 'modalidad',
                tipo_validacion: 'vinculo',
            },
        ],
        id_asociado: 'AS001',
    };

    describe('constructor', () => {
        it('debe construir la entidad correctamente sin atributos ni id_asociado', () => {
            const dataSinOpcionales: EquipoRondero = {
                codigo_equipo: 'RON999',
                terminal: 10,
                usuario: 'tester',
            };

            const entity = new EquiposRonderosEntity(dataSinOpcionales);

            expect(entity.codigo_equipo).toBe('RON999');
            expect(entity.terminal).toBe(10);
            expect(entity.usuario).toBe('tester');
            expect(entity.atributos).toBeUndefined();
            expect(entity.id_asociado).toBeUndefined();
        });
    });

    describe('create', () => {
        it('debe retornar una instancia de EquiposRonderosEntity', () => {
            const entity = EquiposRonderosEntity.create(mockEquipoRondero);

            expect(entity).toBeInstanceOf(EquiposRonderosEntity);
            expect(entity).toEqual(new EquiposRonderosEntity(mockEquipoRondero));
        });
    });
});
