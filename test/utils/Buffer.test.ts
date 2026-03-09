import { decode } from '@util';

describe('decode', () => {
    it('debe decodificar correctamente un base64', () => {
        const base64 = Buffer.from('hola mundo').toString('base64');

        const result = decode(base64);

        expect(result).toBe('hola mundo');
    });

    it('debe retornar string vacío cuando el buffer está vacío', () => {
        const result = decode('');

        expect(result).toBe('');
    });

    it('debe manejar base64 inválido sin lanzar error', () => {
        const result = decode('%%%');

        expect(typeof result).toBe('string');
    });
});
