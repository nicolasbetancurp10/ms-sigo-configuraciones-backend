import { parse, parseError } from '@util';

describe('parse', () => {
    it('debe parsear JSON válido', () => {
        const json = '{"nombre":"nico","edad":30}';

        const result = parse<{ nombre: string; edad: number }>(json);

        expect(result).toEqual({
            nombre: 'nico',
            edad: 30,
        });
    });

    it('debe lanzar error cuando JSON es inválido y withError=true', () => {
        const json = '{"nombre":}';

        expect(() => parse(json)).toThrow(Error);
    });

    it('debe lanzar el string original cuando JSON es inválido y withError=false', () => {
        const json = '{"nombre":}';

        expect(() => parse(json, false)).toThrow(json);
    });
});

describe('parseError', () => {
    it('debe retornar propiedades cuando recibe instancia de Error', () => {
        const error = new Error('falló algo');

        const result = parseError(error);

        expect(result).toMatchObject({
            name: 'Error',
            message: 'falló algo',
        });

        expect(result.stack).toBeDefined();
    });

    it('debe retornar el objeto cuando error es un objeto', () => {
        const error = {
            code: '500',
            message: 'error db',
        };

        const result = parseError(error);

        expect(result).toEqual(error);
    });

    it('debe convertir error primitivo a string', () => {
        const result = parseError('error simple');

        expect(result).toEqual({
            message: 'error simple',
        });
    });

    it('debe convertir number a string', () => {
        const result = parseError(404);

        expect(result).toEqual({
            message: '404',
        });
    });
});
