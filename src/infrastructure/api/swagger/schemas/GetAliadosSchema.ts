export const GetAliadosSchema = {
    schema: {
        description: 'Endpoint para obtener información de equipos aliados.',
        tags: ['Obtener aliados'],
        querystring: {
            type: 'object',
            properties: {
                terminal: { type: 'number', example: 128 },
            },
        },
        response: {
            '200': {
                description: 'Transacción exitosa.',
                type: 'object',
                properties: {
                    isError: { type: 'boolean', example: false },
                    data: {
                        oneOf: [
                            {
                                type: 'object',
                                properties: {
                                    id: { type: 'number', example: 204 },
                                    nombre: { type: 'string', example: 'Fernanda orozco' },
                                    aliado: { type: 'string', example: '202-VERSION URBANA SOS' },
                                    estado: { type: 'boolean', example: false },
                                    terminal: { type: 'number', example: 128 },
                                },
                            },
                            {
                                type: 'array',
                                example: ['Ok'],
                            },
                        ],
                    },
                    timestamp: { type: 'string', format: 'date-time', example: '2023-11-30T20:14:14.602Z' },
                    id: { type: 'string', example: 'f024c2652da6dfd6bb726f33d8f46d6ee4a4b26e' },
                },
            },
            '400': {
                description: 'Transacción fallida.',
                type: 'object',
                properties: {
                    isError: { type: 'boolean', example: true },
                    message: {
                        type: 'string',
                        example: 'Los datos de entrada no corresponden con el esquema definido.',
                    },
                    code: { type: 'string', example: 'BAD_MESSAGE' },
                    cause: { type: 'string', example: '"terminal" must be a safe number' },
                    timestamp: { type: 'string', format: 'date-time', example: '2023-11-30T20:17:08.528Z' },
                    statusCode: { type: 'number', example: 400 },
                    id: { type: 'string', example: 'f546e0e43bcac5e08656c133ce56ae664c33f28f' },
                },
            },
            '404': {
                description: 'Recurso no encontrado',
                type: 'object',
                properties: {
                    message: {
                        type: 'string',
                        example: 'Route GET:/cm-mestros-equipos-backend/api/v1/Segmentos not found',
                    },
                    error: { type: 'string', example: 'Not Found' },
                    statusCode: { type: 'number', example: '404' },
                },
            },
            '500': {
                description: 'Error de servidor',
                type: 'object',
                properties: {
                    isError: { type: 'boolean', example: true },
                    message: {
                        type: 'string',
                        example:
                            'Error en el consumo a Api de aliados consulta HTTPError: Response code 500 (Internal Server Error)',
                    },
                    code: { type: 'string', example: 'UNKNOWN_ERROR' },
                    cause: { type: 'string', example: 'Default translator error' },
                    timestamp: { type: 'string', format: 'date-time', example: '2023-11-30T20:21:03.165Z' },
                    statusCode: { type: 'number', example: '500' },
                    id: { type: 'string', example: 'dc179126e92807c21b03a6897f86aef19e822e65' },
                },
            },
        },
    },
};
