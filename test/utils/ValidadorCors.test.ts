import { esOrigenPermitido, obtenerValidadorCors } from '@util';

describe('esOrigenPermitido', () => {
    it('debe retornar false cuando origin es vacío', () => {
        const result = esOrigenPermitido('', 'http://localhost:3000');
        expect(result).toBe(false);
    });

    it('debe retornar true cuando el origin está permitido', () => {
        const result = esOrigenPermitido('http://localhost:3000', 'http://localhost:3000,http://test.com');

        expect(result).toBe(true);
    });

    it('debe retornar false cuando el origin no está permitido', () => {
        const result = esOrigenPermitido('http://otro.com', 'http://localhost:3000,http://test.com');

        expect(result).toBe(false);
    });

    it('debe manejar espacios en allowedOrigins', () => {
        const result = esOrigenPermitido('http://test.com', ' http://localhost:3000 , http://test.com ');

        expect(result).toBe(true);
    });

    it('debe ignorar valores vacíos en allowedOrigins', () => {
        const result = esOrigenPermitido('http://test.com', ' , http://test.com , ');

        expect(result).toBe(true);
    });
});

describe('obtenerValidadorCors', () => {
    it('debe permitir cuando origin es undefined', () => {
        const validator = obtenerValidadorCors('http://localhost:3000');
        const callback = jest.fn();

        validator(undefined, callback);

        expect(callback).toHaveBeenCalledWith(null, true);
    });

    it('debe permitir cuando origin está en la lista', () => {
        const validator = obtenerValidadorCors('http://localhost:3000,http://test.com');

        const callback = jest.fn();

        validator('http://test.com', callback);

        expect(callback).toHaveBeenCalledWith(null, 'http://test.com');
    });

    it('debe rechazar cuando origin no está permitido', () => {
        const validator = obtenerValidadorCors('http://localhost:3000,http://test.com');

        const callback = jest.fn();

        validator('http://otro.com', callback);

        expect(callback).toHaveBeenCalledWith(null, false);
    });

    it('debe manejar espacios en allowedOrigins', () => {
        const validator = obtenerValidadorCors(' http://localhost:3000 , http://test.com ');

        const callback = jest.fn();

        validator('http://test.com', callback);

        expect(callback).toHaveBeenCalledWith(null, 'http://test.com');
    });

    it('debe ignorar valores vacíos en allowedOrigins', () => {
        const validator = obtenerValidadorCors(' , http://test.com , ');

        const callback = jest.fn();

        validator('http://test.com', callback);

        expect(callback).toHaveBeenCalledWith(null, 'http://test.com');
    });
});
