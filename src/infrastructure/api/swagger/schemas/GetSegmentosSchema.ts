export const GetSegmentosSchema = {
    schema: {
        description: 'Endpoint para obtener información de segmentos.',
        tags: ['Obtener Segmentos'],
        querystring: {
            type: 'object',
            properties: {
                id_aliado: { type: 'number', example: 170, description: '(Obligatorio)' },
            },
            required: ['id_aliado'],
        },
        response: {
            '200': {
                description: 'Transacción exitosa',
                type: 'object',
                properties: {
                    isError: { type: 'boolean', example: false },
                    data: {
                        oneOf: [
                            {
                                type: 'object',
                                properties: {
                                    id: { type: 'number', example: 170 },
                                    nombre: { type: 'string', example: 'jeidy' },
                                    segmento: { type: 'string', example: 'nuevo' },
                                    estado: { type: 'boolean', example: true },
                                },
                            },
                            {
                                type: 'array',
                                example: ['Ok'],
                            },
                        ],
                    },
                    timestamp: { type: 'string', format: 'date-time', example: '2023-03-22T20:55:57.020Z' },
                    id: { type: 'string', example: 'a8efda1c1804dc6a8e514fae271d34e21995d199' },
                },
            },
            '400': {
                description: 'Transacción fallida',
                type: 'object',
                properties: {
                    isError: { type: 'boolean', example: true },
                    message: {
                        type: 'string',
                        example: 'Los datos de entrada no corresponden con el esquema definido',
                    },
                    code: { type: 'string', example: 'BAD_MESSAGE' },
                    cause: { type: 'string', example: 'El campo usuario No puede estar vacío' },
                    timestamp: { type: 'string', format: 'date-time', example: '2023-03-22T21:00:00.000Z' },
                    statusCode: { type: 'number', example: 400 },
                    id: { type: 'string', example: '3630e2ec94581ea7c0ea21dce2ff72d24c698745' },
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
                        example: 'Error al consultar codigo droopError: getaddrinfo ENOTFOUND dbcmtest.loc',
                    },
                    code: { type: 'string', example: 'UNKNOWN_ERROR' },
                    cause: { type: 'string', example: 'Default translator error' },
                    timestamp: { type: 'string', format: 'date-time', example: '2023-03-22T20:52:41.413Z' },
                    statusCode: { type: 'number', example: '500' },
                },
            },
        },
    },
};
