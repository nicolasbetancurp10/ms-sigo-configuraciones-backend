import { filterRange, findFirstCodigoEquipo } from '@domain/services';

describe('findFirstCodigoEquipo', () => {
    it('debe encontrar el primer número disponible en el rango', () => {
        const result = findFirstCodigoEquipo([1, 2, 4, 5], 5, 1);
        expect(result).toBe(3);
    });

    it('debe retornar null si todos los números están ocupados', () => {
        const result = findFirstCodigoEquipo([1, 2, 3, 4, 5], 5, 1);
        expect(result).toBeNull();
    });

    it('debe retornar el mínimo si no está en la lista', () => {
        const result = findFirstCodigoEquipo([2, 3, 4], 5, 1);
        expect(result).toBe(1);
    });

    it('debe retornar el último disponible en el rango', () => {
        const result = findFirstCodigoEquipo([1, 2, 3, 4], 5, 1);
        expect(result).toBe(5);
    });

    it('debe retornar el mínimo si la lista está vacía', () => {
        const result = findFirstCodigoEquipo([], 5, 1);
        expect(result).toBe(1);
    });
});

describe('filterRange', () => {
    it('debe filtrar valores dentro del rango', () => {
        const result = filterRange([1, 2, 3, 4, 5], 2, 4);
        expect(result).toEqual([2, 3, 4]);
    });

    it('debe retornar array vacío si no hay valores en el rango', () => {
        const result = filterRange([1, 2, 3], 5, 10);
        expect(result).toEqual([]);
    });

    it('debe retornar todos los valores si todos están dentro del rango', () => {
        const result = filterRange([3, 4, 5], 3, 5);
        expect(result).toEqual([3, 4, 5]);
    });

    it('debe incluir valores exactamente en los límites', () => {
        const result = filterRange([1, 2, 3, 4], 2, 3);
        expect(result).toEqual([2, 3]);
    });
});
