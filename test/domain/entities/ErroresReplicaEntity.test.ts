import { ErorresReplicaEntity } from '@domain/entities/ErroresReplicaEntity';
import { IErroresReplica } from '@domain/interfaces';

describe('ErorresReplicaEntity', () => {
    it('debe crear la entidad correctamente desde el constructor', () => {
        const data: IErroresReplica = {
            id_transaccion: 1,
            equipo: 'EQ001',
            terminal: 10,
            empleado: 'user1',
            tabla: 'equipos',
            repositorio: 'EquiposDAO',
            query: 'SELECT * FROM equipos',
            error: 'error test',
        };

        const result = new ErorresReplicaEntity(data);

        expect(result).toEqual({
            id_transaccion: 1,
            equipo: 'EQ001',
            terminal: 10,
            empleado: 'user1',
            tabla: 'equipos',
            repositorio: 'EquiposDAO',
            query: 'SELECT * FROM equipos',
            error: 'error test',
        });
    });

    it('debe crear la entidad usando el método estático create', () => {
        const data: IErroresReplica = {
            id_transaccion: 2,
            equipo: 'EQ002',
            terminal: 20,
            empleado: 'user2',
            tabla: 'gtequipos',
            repositorio: 'GtEquiposDAO',
            query: 'INSERT INTO gtequipos',
            error: new Error('fail'),
        };

        const result = ErorresReplicaEntity.create(data);

        expect(result).toBeInstanceOf(ErorresReplicaEntity);
        expect(result.id_transaccion).toBe(2);
        expect(result.equipo).toBe('EQ002');
        expect(result.terminal).toBe(20);
        expect(result.error).toEqual(new Error('fail'));
    });
});
