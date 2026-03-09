import { IEquipoMovil } from '@application/data/in';
import { remodel } from '@application/util/remodelEquipomovil';

describe('remodel', () => {
    it('debe transformar correctamente IEquipoMovil a IEquipoMovilRemodel', () => {
        const input: IEquipoMovil = {
            nombre: 'Equipo 1',
            codigo_equipo: 'EQ001',
            usuario: 'usuario1',
            id_categoria: 10,
            terminal: 123,
            id_atributos: ['A1'],
            activo: true,
            origen: 'test',
            id_segmento: '1',
        };

        const result = remodel(input);

        expect(result).toEqual({
            id_segmento: '1',
            codigo_droop: 'EQ001',
            nombre: 'Equipo 1',
            terminal: 123,
            usuario_equipo: 'usuario1',
        });
    });
});
