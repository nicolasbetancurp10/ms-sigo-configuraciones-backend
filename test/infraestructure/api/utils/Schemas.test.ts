import 'reflect-metadata';
import Joi from 'joi';
import { parse, decode } from '@util';
import { pubSubSchema } from '@infrastructure/api/schemas';
import { BadMessageException, BadMessagePubSubException } from '@domain/exceptions';
import { validateData, validateDataPubSub, validatePubSub } from '@infrastructure/api';

jest.mock('@util', () => {
    const actual = jest.requireActual('@util');
    return {
        ...actual,
        parse: jest.fn(),
        decode: jest.fn(),
    };
});

jest.mock('@infrastructure/api/schemas', () => ({
    pubSubSchema: {
        validate: jest.fn(),
    },
}));

describe('validateData', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('debe retornar el value cuando la data es válida', () => {
        const schema = Joi.object({
            nombre: Joi.string().required(),
            edad: Joi.number().required(),
        });

        const data = {
            nombre: 'Nico',
            edad: '25',
        };

        const result = validateData<{ nombre: string; edad: number }>(schema, data);

        expect(result).toEqual({
            nombre: 'Nico',
            edad: 25,
        });
    });

    it('debe lanzar BadMessageException cuando el schema falla', () => {
        const consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation();

        const schema = Joi.object({
            nombre: Joi.string().required(),
        });

        expect(() => validateData(schema, { edad: 10 })).toThrow(BadMessageException);
        expect(consoleErrorSpy).toHaveBeenCalled();

        consoleErrorSpy.mockRestore();
    });

    it('debe lanzar error cuando dataToValidate es undefined', () => {
        const schema = Joi.object({
            nombre: Joi.string(),
        });

        expect(() => validateData(schema, undefined)).toThrow('mensaje indefinido');
    });
});

describe('validateDataPubSub', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('debe retornar el value cuando el payload pubsub y el schema son válidos', () => {
        const schema = Joi.object({
            nombre: Joi.string().required(),
            edad: Joi.number().required(),
        });

        const dataToValidate = {
            message: {
                data: 'base64-data',
                publishTime: '2026-03-09T00:00:00.000Z',
                messageId: '123',
            },
        };

        (pubSubSchema.validate as jest.Mock).mockReturnValue({
            error: null,
            value: dataToValidate,
        });

        (decode as jest.Mock).mockReturnValue('{"nombre":"Nico","edad":"25"}');
        (parse as jest.Mock).mockReturnValue({
            nombre: 'Nico',
            edad: '25',
        });

        const result = validateDataPubSub<{ nombre: string; edad: number }>(schema, dataToValidate);

        expect(decode).toHaveBeenCalledWith('base64-data');
        expect(parse).toHaveBeenCalledWith('{"nombre":"Nico","edad":"25"}');
        expect(result).toEqual({
            nombre: 'Nico',
            edad: 25,
        });
    });

    it('debe lanzar BadMessagePubSubException cuando falla el schema interno', () => {
        const consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation();

        const schema = Joi.object({
            nombre: Joi.string().required(),
        });

        const dataToValidate = {
            message: {
                data: 'base64-data',
                publishTime: '2026-03-09T00:00:00.000Z',
                messageId: '123',
            },
        };

        (pubSubSchema.validate as jest.Mock).mockReturnValue({
            error: null,
            value: dataToValidate,
        });

        (decode as jest.Mock).mockReturnValue('{"edad":25}');
        (parse as jest.Mock).mockReturnValue({
            edad: 25,
        });

        expect(() => validateDataPubSub(schema, dataToValidate)).toThrow(BadMessagePubSubException);
        expect(consoleErrorSpy).toHaveBeenCalled();

        consoleErrorSpy.mockRestore();
    });

    it('debe lanzar BadMessagePubSubException cuando dataToValidate es undefined', () => {
        const schema = Joi.object({
            nombre: Joi.string(),
        });

        expect(() => validateDataPubSub(schema, undefined)).toThrow(BadMessagePubSubException);
    });

    it('debe lanzar BadMessagePubSubException cuando validatePubSub retorna null', () => {
        const schema = Joi.object({
            nombre: Joi.string(),
        });

        (pubSubSchema.validate as jest.Mock).mockReturnValue({
            error: new Error('invalid pubsub'),
            value: null,
        });

        const dataToValidate = {
            message: {},
        };

        expect(() => validateDataPubSub(schema, dataToValidate)).toThrow(BadMessagePubSubException);
    });
});

describe('validatePubSub', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('debe retornar null cuando dataToValidate no es un objeto', () => {
        expect(validatePubSub(null)).toBeNull();
        expect(validatePubSub('texto')).toBeNull();
        expect(validatePubSub(123)).toBeNull();
    });

    it('debe retornar null cuando isPubSub es null', () => {
        const data = {
            message: {
                data: 'abc',
                publishTime: '2026-03-09T00:00:00.000Z',
                messageId: '1',
            },
        };

        expect(validatePubSub(data, null)).toBeNull();
    });

    it('debe retornar value cuando pubSubSchema valida correctamente', () => {
        const data = {
            message: {
                data: 'abc',
                publishTime: '2026-03-09T00:00:00.000Z',
                messageId: '1',
            },
        };

        const validatedValue = {
            message: {
                data: 'abc',
                publishTime: '2026-03-09T00:00:00.000Z',
                messageId: '1',
            },
        };

        (pubSubSchema.validate as jest.Mock).mockReturnValue({
            error: null,
            value: validatedValue,
        });

        const result = validatePubSub(data);

        expect(pubSubSchema.validate).toHaveBeenCalledWith(
            {
                message: {
                    data: 'abc',
                    publishTime: '2026-03-09T00:00:00.000Z',
                    messageId: '1',
                },
            },
            {
                convert: true,
                abortEarly: false,
            },
        );

        expect(result).toEqual(validatedValue);
    });

    it('debe retornar null cuando pubSubSchema no valida', () => {
        const data = {
            message: {
                data: 'abc',
                publishTime: '2026-03-09T00:00:00.000Z',
                messageId: '1',
            },
        };

        (pubSubSchema.validate as jest.Mock).mockReturnValue({
            error: new Error('schema error'),
            value: null,
        });

        const result = validatePubSub(data);

        expect(result).toBeNull();
    });
});
