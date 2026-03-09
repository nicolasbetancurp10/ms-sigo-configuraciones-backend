import { TransaccionEntity } from '@domain/entities/TransaccionEntity';
import { ITransaccion } from '@domain/interfaces';

describe('TransaccionEntity', () => {
    it('debe crear la entidad correctamente desde el constructor', () => {
        const data: ITransaccion = {
            equipo: 'EQ001',
            terminal: 10,
            equipo_fijo: true,
            tabla_equipos: true,
            tabla_gtequipos: false,
            coleccion_widgetdroop: true,
            payload: '{"test":1}',
            response: '{"ok":true}',
            usuario: 'user1',
            origen_app: 'api',
            accion: 'CREATE',
            tiempo_respuesta: null,
        };

        const result = new TransaccionEntity(data);

        expect(result.equipo).toBe('EQ001');
        expect(result.terminal).toBe(10);
        expect(result.equipo_fijo).toBe(true);
        expect(result.tabla_equipos).toBe(true);
        expect(result.tabla_gtequipos).toBe(false);
        expect(result.coleccion_widgetdroop).toBe(true);
        expect(result.payload).toBe('{"test":1}');
        expect(result.response).toBe('{"ok":true}');
        expect(result.tiempo_respuesta).toBeNull();
        expect(result.usuario).toBe('user1');
        expect(result.origen_app).toBe('api');
        expect(result.accion).toBe('CREATE');
    });

    it('debe crear la entidad usando el método estático create', () => {
        const data: ITransaccion = {
            equipo: 'EQ002',
            terminal: 20,
            equipo_fijo: false,
            tabla_equipos: false,
            tabla_gtequipos: true,
            coleccion_widgetdroop: false,
            payload: '{}',
            response: '{}',
            usuario: 'user2',
            origen_app: 'scheduler',
            accion: 'UPDATE',
            tiempo_respuesta: 150,
        };

        const result = TransaccionEntity.create(data);

        expect(result).toBeInstanceOf(TransaccionEntity);
        expect(result.equipo).toBe('EQ002');
        expect(result.terminal).toBe(20);
        expect(result.usuario).toBe('user2');
        expect(result.accion).toBe('UPDATE');
    });
});
